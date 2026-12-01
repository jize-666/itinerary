"""Pack the film's LWH1 metre grid into LWZ1 (lossless) and verify the round trip.

Usage: python3 scripts/stage/lawu-pack.py RAW.bin [OUT.lwz]   (default OUT: public/stage/lawu/relief.lwz)

LWZ1 = the same 32-byte header with magic "LWZ1", then a deflate-raw stream of:
  plane predictor p = left + up - upleft (first row: left; first column: up; [0,0]: 0),
  residual d = v - p (int16, wraps), zigzag z = (d << 1) ^ (d >> 15) (uint16),
  all low bytes of z, then all high bytes of z.
The decoder (src/engine/stage/lawu/pack.ts) returns exactly the original LWH1 bytes.
"""
import array
from pathlib import Path
import hashlib
import struct
import sys
import zlib

# SHA-256 of the raw LWH1 grid built by lawu-dem.py from the pinned SRTM tile.
RAW_DIGEST = "88ee79c4843a656bb8b56ebbd5314240827479f3a01fcdaf6b6e22064a947d65"
ROOT = Path(__file__).resolve().parents[2]
DEFAULT_OUT = ROOT / "public/stage/lawu/relief.lwz"


def _grid(raw):
    magic, nx, ny = struct.unpack_from("<4sHH", raw, 0)
    assert magic == b"LWH1" and len(raw) == 32 + nx * ny * 2, "not an LWH1 grid"
    v = array.array("h")
    v.frombytes(raw[32:])
    if sys.byteorder != "little":
        v.byteswap()
    return nx, ny, v


def _predict(v, nx, i):
    x, y = i % nx, i // nx
    if y == 0:
        return v[i - 1] if x else 0
    if x == 0:
        return v[i - nx]
    return v[i - 1] + v[i - nx] - v[i - nx - 1]


def _wrap(n):
    return ((n + 32768) & 0xFFFF) - 32768


def pack(raw):
    nx, ny, v = _grid(raw)
    lo, hi = bytearray(nx * ny), bytearray(nx * ny)
    for i in range(nx * ny):
        d = _wrap(v[i] - _predict(v, nx, i))
        z = ((d << 1) ^ (d >> 15)) & 0xFFFF
        lo[i], hi[i] = z & 255, z >> 8
    c = zlib.compressobj(9, zlib.DEFLATED, -15, 9)
    return b"LWZ1" + raw[4:32] + c.compress(bytes(lo + hi)) + c.flush()


def unpack(packed):
    assert packed[:4] == b"LWZ1"
    nx, ny = struct.unpack_from("<HH", packed, 4)
    body = zlib.decompress(packed[32:], -15)
    n = nx * ny
    assert len(body) == 2 * n
    v = array.array("h", bytes(2 * n))
    for i in range(n):
        z = body[i] | (body[n + i] << 8)
        d = (z >> 1) ^ -(z & 1)
        v[i] = _wrap(_predict(v, nx, i) + d)
    if sys.byteorder != "little":
        v.byteswap()
    return b"LWH1" + packed[4:32] + v.tobytes()


def write(raw, out=DEFAULT_OUT):
    if hashlib.sha256(raw).hexdigest() != RAW_DIGEST:
        raise SystemExit("Raw grid checksum changed; review the DEM before updating RAW_DIGEST.")
    packed = pack(raw)
    if unpack(packed) != raw:
        raise SystemExit("Packed grid does not decode to the raw grid.")
    out.parent.mkdir(exist_ok=True, parents=True)
    out.write_bytes(packed)
    print(f"{out.name}: {len(raw)} -> {len(packed)} bytes, decodes to SHA256 {hashlib.sha256(unpack(packed)).hexdigest()}")


if __name__ == "__main__":
    write(Path(sys.argv[1]).read_bytes(), Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_OUT)

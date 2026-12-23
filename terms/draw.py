"""Draw terms/point-blow-up.svg: the smallest case of the paper, the blow-up of a point of a surface.

    python3 terms/draw.py

A schematic picture. On the right lines pass through the point Z. On the left the same lines meet the curve F,
one point of F for each direction.
"""
from math import cos, pi, sin, tan
from pathlib import Path

W, H = 340, 190
ANGLES = [-pi/3, -pi/6, 0, pi/6, pi/3]
F_X, Z, REACH = 72, (262, 92), 66

out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{3*W}" height="{3*H}">']


def line(x, y, a, reach):
    dx, dy = reach * cos(a), reach * sin(a)
    out.append(f'<path d="M{x-dx:.1f} {y-dy:.1f}L{x+dx:.1f} {y+dy:.1f}" stroke="var(--blue)" stroke-width="1.8"/>')


def text(x, y, words):
    out.append(f'<text x="{x}" y="{y}" fill="var(--ink)" font-family="STIX Two Text,serif" font-size="19" '
               f'font-style="italic" text-anchor="middle">{words}</text>')


for a in ANGLES:
    line(*Z, a, REACH)
    line(F_X, Z[1] + 36 * tan(a), a / 3, 52)
out.append(f'<path d="M{F_X} 10V{H-28}" stroke="var(--rust)" stroke-width="3"/>')
out.append(f'<circle cx="{Z[0]}" cy="{Z[1]}" r="5" fill="var(--rust)"/>')
out.append(f'<path d="M146 {Z[1]}H180M173 {Z[1]-5}L180 {Z[1]}L173 {Z[1]+5}" fill="none" stroke="var(--ink)" stroke-width="1.4"/>')
text(163, Z[1] - 11, 'p')
text(F_X, H - 8, 'F')
text(Z[0], Z[1] + 34, 'Z')
out.append('</svg>')
Path(__file__).with_name('point-blow-up.svg').write_text('\n'.join(out) + '\n')

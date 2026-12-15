# Standard flips of discrepancy one

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21924798-blue.svg)](https://doi.org/10.5281/zenodo.21924798) · Originally published 2026-08-13 ([10.5281/zenodo.21924799](https://doi.org/10.5281/zenodo.21924799))

## Read the paper

[**Open the paper (PDF) →**](https://tavisrudd.github.io/discrepancy-one-flips/discrepancy_one_flips.pdf)

**Title:** *Standard flips of discrepancy one: extremal `J`-normalization and
the Meijer aperture at `nu = 1`.*

Shen and Shoemaker (arXiv:2502.08762) compute the extremal quantum spectrum
of a standard flip `X --> X'` with exceptional locus `P(V)` inside `X`, where
`V` and `V'` have ranks `r` and `s`, and show that the Gamma-class
decomposition of `H^*(X)` attached to the Belmans-Fu-Raedschelders
semiorthogonal decomposition is a decomposition into asymptotic classes.

Their explicit formula for the extremal `J`-function of the local model is
stated under `r - s > 1`, a remark asserts that the same series is not
`J`-normalized when `r - s <= 1`, and the Barnes asymptotic expansion is
applied under the same inequality.  Their Theorem 1.2 is printed only for
`r - s > 1`, while the later results are stated in a range that includes
blow-ups; the printed proof chain for those later results does not reach the
discrepancy-one range `r = s + 1`, `s >= 1`, which contains every
codimension-two blow-up.

This note supplies the two missing steps.  An exact `z`-order count shows
that the degree-`d` summand of the series has `z`-order at most
`1 - s - (r - s) d`, hence at most `-1` for every `d >= 1` when `r = s + 1`
and `s >= 1`, so uniqueness of the `J`-slice of Givental's cone identifies
the series with the extremal `J`-function.  The cone membership this uses is
proved rather than quoted: for split bundles from Brown's toric-fibration
theorem and the twisted theory of Coates and Givental, in the form proved by
Coates, Corti, Iritani and Tseng, and in general by a flag-bundle pullback
and a deformation to the associated graded.  At `nu = r - s = 1` the correct
Meijer sector comes from Barnes' expansion with `epsilon = 1/2` rather than
from specializing the printed sector.  The corrected sector is still an open
sector about the eigenvalue ray, which is all the later single-ray
asymptotics use; it also meets the ambient sector in an open sector of
opening `2 pi`, which corrects a side remark of Shen and Shoemaker.  The rank-one projective-bundle
endpoint `(r, s) = (1, 0)`, whose fibres contain no extremal line, is
excluded; its formal hypergeometric expression already fails the required
normalization.

## Build

From this directory, run:

```text
make check
```

This rebuilds the manuscript with `latexmk` and fails on any LaTeX warning
or overfull box.  The toolchain is pinned by the flake
in this directory; `make` calls it through `nix develop`.  There is no
computational or formal artifact: every claim in the note is proved in the
text.

## AI assistance

This project was developed with extensive assistance from OpenAI Codex and
Anthropic Claude. Under the author's direction, the systems assisted with proof
exploration, literature research, exact computation, verification, and
manuscript drafting and revision. The author checked the resulting arguments,
computations, code, and cited sources, reviewed and edited all AI-assisted
material, and assumes responsibility for all content.

## License

The contents of this repository are licensed under CC BY 4.0; see `LICENSE`.

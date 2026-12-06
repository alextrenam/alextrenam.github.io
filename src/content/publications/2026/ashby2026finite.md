---
title: "A finite element method for a non-Newtonian dilute polymer fluid"
author: "B. S. Ashby and G. R. Barrenechea and A. Lukyanov and T. Pryer and A. Trenam"
year: 2026
month: 11
journal: "ESAIM: Mathematical Modelling and Numerical Analysis"
volume: "60"
pages: "2683–2720"
doi: "10.1051/m2an/2026074"
---

We study the discretization of a uniaxial (rank-one) reduction of the Oldroyd-B model for dilute polymer solutions, in which the conformation tensor is represented as σ = b ⊗ b. Building on structural analogies with magnetohydrodynamics (MHD), we formulate a finite element framework compatible with the de Rham complex, so that the discrete velocity is exactly divergence-free. The spatial discretization combines an interior-penalty treatment of viscosity with upwind transport to control stress layers, and we prove inf–sup conditions for the mixed pairs. For time-stepping, we design an implicit–explicit (IMEX) scheme that is linear at each step and show well-posedness of the fully discrete problem together with a discrete energy law mirroring the continuum dissipation for the unmodified reduced model. Numerical experiments include a manufactured-solution test and canonical benchmarks comprising lid-driven cavity, pipe-with-cavity, 4:1 planar contraction, and constrained flow past a cylinder. The computations demonstrate spatial accuracy and resolve sharp stress gradients and corner singularities while using the reduced number of constitutive unknowns provided by the uniaxial model. The results indicate that de Rham-compatible discretizations coupled with energy-stable IMEX time integration provide a structure-preserving framework for computations at elevated elasticity.
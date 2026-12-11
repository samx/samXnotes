window.SAMX_CONTENT = [
  {
    "id": "maths1",
    "title": "Mathematics-I: Calculus and Linear Algebra",
    "code": "25BSC-MATH-103H",
    "semester": 1,
    "description": "Calculus, matrices, vector spaces and eigenvalues • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Calculus",
        "chapters": [
          {
            "title": "Limits, extrema and mean value theorems",
            "summary": "Check indeterminate forms; stationary points need a sign test. Rolle is a special case of Lagrange MVT.",
            "summaryHi": "Pehle indeterminate form check karo; stationary point ko test karo. Rolle, Lagrange MVT ka special case hai.",
            "english": "For 0/0 or infinity/infinity limits, L’Hôpital’s rule permits differentiating numerator and denominator separately when its hypotheses hold. Do not differentiate a product without first rearranging it.\n\nA local extremum occurs where the derivative changes sign, or at a nondifferentiable point. At a stationary point, f″>0 gives a local minimum and f″<0 a maximum; zero is inconclusive.\n\nRolle: continuity on [a,b], differentiability on (a,b), equal endpoint values imply some f′(c)=0. Lagrange MVT replaces zero with secant slope. Cauchy MVT relates increments of two functions: (f(b)−f(a))g′(c)=(g(b)−g(a))f′(c).",
            "hinglish": "0/0 ya infinity/infinity ho aur rule ki conditions valid hon tab numerator aur denominator alag differentiate karte hain.\n\nMax-min ke liye f′=0 ke candidates aur nondifferentiable points check karo. f″ positive ho to min, negative ho to max; zero ho to sign test.\n\nRolle mein endpoints equal aur curve smooth hota hai, isliye beech mein horizontal tangent milta hai. Lagrange mein tangent slope secant ke equal hoti hai. Cauchy mein do functions ki change compare hoti hai.",
            "examples": [
              {
                "question": "Verify Rolle’s theorem for f(x)=x²−4x+3 on [1,3].",
                "solution": "Polynomial is continuous and differentiable; f(1)=f(3)=0. f′=2x−4; set it to zero: c=2, inside (1,3).",
                "solutionHi": "Polynomial continuous aur differentiable hai. Dono endpoint par 0. 2x−4=0 se c=2 milta hai.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "f'(c)=\\frac{f(b)-f(a)}{b-a}",
            "mnemonic": "Rolle = same endpoint, zero slope.",
            "diagramFlow": [
              "Endpoint a",
              "Interior tangent",
              "Endpoint b"
            ],
            "meme": "When f′ = 0 and you declare a maximum: second derivative enters the chat."
          },
          {
            "title": "Taylor, curvature and special integrals",
            "summary": "Taylor expands around a; Maclaurin around 0. Curvature measures bending. Beta and Gamma convert special integrals.",
            "summaryHi": "Taylor a ke around; Maclaurin zero ke around. Curvature bend batata hai. Beta-Gamma se special integral solve hota hai.",
            "english": "Taylor polynomial uses derivatives at the expansion point; a remainder controls the error. Maclaurin series for eˣ begins 1+x+x²/2!+…; sin x uses alternating odd powers.\n\nFor y=f(x), radius of curvature is (1+y′²)^(3/2)/|y″|. The evolute is the locus of curvature centres; an involute can be imagined as a taut string unwinding from a curve.\n\nGamma(n+1)=n! for nonnegative integers; B(p,q)=Γ(p)Γ(q)/Γ(p+q), p,q>0. A disk of radius y gives volume π∫y² dx; surface of revolution is 2π∫|y|√(1+y′²) dx.",
            "hinglish": "Taylor mein point a par derivatives se polynomial banta hai; remainder error batata hai. Maclaurin a=0 hai. eˣ ke terms factorial se divide hote hain, sin x mein odd powers.\n\nCurvature jitna bada utna sharp bend; radius uska reciprocal. Evolute centres ka locus hai, involute string kholne jaisa.\n\nGamma factorial extend karta hai; Beta ka Gamma se relation hai. Revolving curve mein disks ke areas integrate karke volume aur circumference × arc length integrate karke surface milta hai.",
            "examples": [
              {
                "question": "Evaluate the integral of e^(−x²)x^(2n−1) from 0 to infinity (n>0).",
                "solution": "Let t=x², dt=2x dx. Then x^(2n−1)dx=½t^(n−1)dt. The integral becomes Γ(n)/2. For positive integer n it is (n−1)!/2.",
                "solutionHi": "t=x² rakho, dt=2x dx. Integral ½∫e^(−t)t^(n−1)dt = Γ(n)/2. Integer n ke liye (n−1)!/2.",
                "source": "Adapted topic/question • samXstudy Maths-I Dec 2018, 24002 Q9(b); older scheme OCR draft"
              }
            ],
            "formula": "f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n,\\quad B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}",
            "mnemonic": "Taylor: centre, derivatives, factorial, powers."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Matrices",
        "chapters": [
          {
            "title": "Rank, echelon form and inverse",
            "summary": "Rank counts pivots; row operations preserve rank. Invert a square matrix only if rank is full.",
            "summaryHi": "Rank = pivots. Row operations se rank same rehta hai. Full rank square matrix ka inverse hota hai.",
            "english": "Matrix multiplication is row by column, generally AB≠BA. Determinant is defined for square matrices and is nonzero exactly when the matrix is invertible. Elementary operations exchange rows, scale by a nonzero number or add a multiple of one row to another.\n\nEchelon form has leading entries moving right and zero rows at bottom. Rank equals the number of pivots; the normal form under invertible row and column operations is diag(I_r,0). To find inverse, reduce [A|I] to [I|A⁻¹].",
            "hinglish": "Matrix multiplication row aur column ka dot product hai; order important hai. Determinant nonzero matlab inverse exist.\n\nRow interchange, nonzero scaling aur row addition allowed hain. Echelon form mein pivots count karo. Normal form mein r identity entries baaki zero. Inverse ke liye [A|I] ko row operations se [I|inverse] banao.",
            "examples": [
              {
                "question": "Find rank of rows (1,2,3), (1,4,2), (2,6,5).",
                "solution": "The third row is the sum of the first two. Subtract row 1 from row 2 to obtain (0,2,−1), and subtract rows 1 and original row 2 from row 3 to obtain zero. Two independent rows remain; rank=2.",
                "solutionHi": "R3=R1+R2, isliye R3 zero ho sakti hai. R2−R1=(0,2,−1) nonzero hai. Do pivots, rank 2.",
                "source": "Adapted • Maths-I Dec 2018, 24002 Q1(b), OCR draft"
              }
            ],
            "formula": "\\operatorname{rank}(A)=r,\\quad AA^{-1}=I",
            "mnemonic": "Pivot count, not the number of columns."
          },
          {
            "title": "Solving linear systems",
            "summary": "Compare rank(A) and rank([A|b]); equal ranks mean consistent. Unique if rank equals unknown count.",
            "summaryHi": "A aur augmented matrix ke rank equal to solution hai; rank unknown count ke equal ho to unique.",
            "english": "For Ax=b, Gaussian elimination uses row operations and back substitution. Gauss-Jordan eliminates above pivots as well. If a row becomes [0 … 0 | nonzero], the system is inconsistent. If rank(A)=rank([A|b])<n, there are n−r free variables.\n\nCramer’s rule applies to a square system with det A≠0: replace column i by b and divide the resulting determinant by det A. A homogeneous system always has zero solution, and nonzero solutions when rank<n.",
            "hinglish": "Ax=b ko augmented matrix banao. Gauss mein forward elimination aur back substitution; Gauss-Jordan mein pivot ke upar bhi zero. Agar 0=nonzero mile to no solution. Equal ranks lekin rank<n ho to free variables.\n\nCramer sirf nonsingular square system par use hota hai. Homogeneous system mein zero solution hamesha hai, rank<n par nonzero bhi. ",
            "examples": [
              {
                "question": "Solve x+2y=5, 2x+y=4.",
                "solution": "Subtract twice the first equation from the second: −3y=−6, y=2. Substitute into first equation: x=1. Check both equations.",
                "solutionHi": "Second equation se 2×first subtract karo: −3y=−6, y=2. First mein put karo: x=1.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "x_i=\\frac{\\det A_i}{\\det A},\\quad r(A)=r([A|b])",
            "mnemonic": "Same rank = possible; full rank = unique.",
            "diagramFlow": [
              "Augmented matrix",
              "Row elimination",
              "Check consistency",
              "Back substitution"
            ]
          }
        ]
      },
      {
        "id": "u3",
        "title": "Vector Spaces and Linear Transformations",
        "chapters": [
          {
            "title": "Subspaces, span, basis and dimension",
            "summary": "A subspace contains zero and is closed under linear combinations. Basis = independent spanning set.",
            "summaryHi": "Subspace mein zero aur linear combinations hone chahiye. Basis = independent + spanning.",
            "english": "A vector space supports addition and scalar multiplication satisfying the vector-space axioms. To test a subset, check zero and closure under au+bv for arbitrary scalars. Span is the collection of all linear combinations. A set is independent if its zero combination has only zero coefficients; a basis is independent and spans the entire space. Dimension is the number of basis vectors. Row reduction on the matrix whose columns are the vectors identifies pivot columns; use the original columns as a basis of the column space.",
            "hinglish": "Vector space mein vector add aur scalar multiply kar sakte hain. Subspace ke liye zero aur au+bv test karo. Span sab possible linear combinations hai. Independence mein zero combination ke liye sab coefficients zero hone chahiye. Basis independent bhi ho aur poora space cover bhi kare. Dimension basis ki length hai. Pivot columns original matrix se lo.",
            "examples": [
              {
                "question": "Check dependence of (2,−1,4), (0,1,2), (6,−1,16).",
                "solution": "Three times the first plus twice the second is (6,−1,16). Thus 3v₁+2v₂−v₃=0 is a nontrivial relation; vectors are dependent.",
                "solutionHi": "3v₁+2v₂ exactly v₃ hai. Nonzero coefficients wala zero combination mila, so dependent.",
                "source": "Adapted • Maths-I Dec 2018, 24002 Q5(a), OCR draft"
              }
            ],
            "formula": "c_1v_1+\\cdots+c_kv_k=0\\Rightarrow c_i=0\\;(\\text{independence})",
            "mnemonic": "Basis = no extras, no gaps."
          },
          {
            "title": "Linear maps, kernel and rank-nullity",
            "summary": "A linear map preserves combinations. Kernel maps to zero; image is the output space; dimensions add to input dimension.",
            "summaryHi": "Linear map combinations preserve karta hai. Kernel zero output, image possible outputs. Rank+nullity=input dimension.",
            "english": "A map T is linear if T(au+bv)=aT(u)+bT(v). Its matrix in chosen bases has columns equal to the coordinates of T(basis vectors). Kernel is the solution of Ax=0, image is the column space of A. Rank-nullity holds for finite-dimensional domain V.\n\nComposition T∘S corresponds to product A_T A_S in compatible bases. A bijective linear map has a linear inverse; for equal finite dimensions full rank implies bijective.",
            "hinglish": "T tab linear hai jab addition aur scaling preserve kare. Standard basis ka output matrix ke columns banta hai. Ax=0 solve karke kernel; column space image.\n\nComposition mein pehle S phir T, matrix product A_T A_S. One-to-one aur onto ho to inverse hota hai.",
            "examples": [
              {
                "question": "Find rank and nullity of T(x,y,z)=(x+y,z).",
                "solution": "Matrix [[1,1,0],[0,0,1]] has two pivots, so rank=2. Kernel requires y=−x and z=0, spanned by (1,−1,0). Nullity=1; 2+1=3.",
                "solutionHi": "Do pivot hain rank 2. Kernel mein y=−x, z=0, ek free variable. Nullity 1. Total 3.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T",
            "mnemonic": "Kernel asks what disappears; image asks what survives.",
            "diagramFlow": [
              "Input vector",
              "Linear transformation",
              "Output vector"
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Eigenvalues and Inner Product Spaces",
        "chapters": [
          {
            "title": "Eigenvalues, diagonalization and special matrices",
            "summary": "Solve det(A−λI)=0 then find eigenvectors. Diagonalizable iff enough independent eigenvectors.",
            "summaryHi": "Det(A−λI)=0 se λ; phir nullspace se eigenvectors. n independent eigenvectors hon to diagonalization.",
            "english": "An eigenvector is nonzero and changes only by a scalar under A. Roots of characteristic polynomial give eigenvalues. Solve (A−λI)v=0 for eigenspaces. If A has n independent eigenvectors, A=PDP⁻¹ with eigenvectors as columns of P. A real symmetric matrix is orthogonally diagonalizable; skew-symmetric Aᵀ=−A; orthogonal Q satisfies QᵀQ=I and preserves lengths. Repeated eigenvalues do not automatically guarantee diagonalizability.",
            "hinglish": "Eigenvector ki direction same (ya reverse) rehti hai, magnitude scale hota hai. Characteristic equation ke roots eigenvalues. Har λ par homogeneous equations solve karo. P mein independent eigenvectors aur D mein matching λ rakho. Symmetric matrix orthogonal basis se diagonalize hoti hai. Skew mein transpose negative, orthogonal mein transpose inverse. Repeated eigenvalue par vectors count karna zaroori hai.",
            "examples": [
              {
                "question": "Find eigenvalues and eigenvectors of [[2,1],[1,2]].",
                "solution": "Characteristic determinant=(2−λ)²−1=0, so λ=3,1. At λ=3, x=y, eigenvector (1,1); at λ=1, x=−y, eigenvector (1,−1). They are independent and perpendicular.",
                "solutionHi": "(2−λ)²−1=0 se 3 aur 1. λ=3 par x=y; λ=1 par x=−y. Dono independent aur perpendicular.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "Av=\\lambda v,\\quad \\det(A-\\lambda I)=0,\\quad A=PDP^{-1}",
            "mnemonic": "Eigen: direction stays on its own line.",
            "meme": "Matrix: I will transform everything. Eigenvector: not my direction."
          },
          {
            "title": "Inner products and Gram–Schmidt",
            "summary": "Inner product defines length and angle; subtract projections to orthogonalize.",
            "summaryHi": "Dot product se angle/length. Projection subtract karo, phir normalize karo.",
            "english": "An inner product is positive definite, conjugate symmetric (symmetric over real spaces) and linear in one argument with the corresponding convention. Norm is √⟨v,v⟩. Orthogonal vectors have inner product zero; orthogonal complement consists of vectors perpendicular to every vector in a subspace. Gram–Schmidt takes independent vectors and subtracts projections onto preceding orthogonal vectors, then normalizes if an orthonormal basis is required.",
            "hinglish": "Inner product se norm aur angle milte hain. Real space mein dot product zero matlab orthogonal. Subspace ke har vector se perpendicular set uska orthogonal complement. Gram–Schmidt mein pehle vector ko rakho, agle se projection hatao; norm se divide karke unit vector banao.",
            "examples": [
              {
                "question": "Orthogonalize (1,1), (1,0).",
                "solution": "u₁=(1,1); projection coefficient=1/2. u₂=(1/2,−1/2). Normalize to (1,1)/√2 and (1,−1)/√2. Dot product zero.",
                "solutionHi": "u₁=(1,1), projection ½(1,1). Subtract se (½,−½). Normalize karne par dono unit vectors (1,±1)/√2.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "u_2=v_2-\\frac{\\langle v_2,u_1\\rangle}{\\langle u_1,u_1\\rangle}u_1",
            "mnemonic": "Project → subtract → normalize.",
            "image": "assets/gram-schmidt.svg",
            "imageAlt": "Vector minus its projection yields a perpendicular component."
          }
        ]
      }
    ]
  },
  {
    "id": "physics",
    "title": "Semiconductor Physics",
    "code": "25BSC-PHY-103H",
    "semester": 1,
    "description": "Quantum mechanics, electronic materials, semiconductors and lasers • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Quantum Mechanics",
        "chapters": [
          {
            "title": "Photons, matter waves and uncertainty",
            "summary": "Energy is quantized; photon energy hf. Matter has wavelength h/p; uncertainty is intrinsic.",
            "summaryHi": "Energy packets mein; photon hf. Matter wavelength h/p; uncertainty fundamental hai.",
            "english": "Classical physics fails to explain blackbody spectrum and photoelectric thresholds. Planck assigns oscillator energies nhf, giving spectral energy density uν=8πhν³/[c³(exp(hν/kT)−1)]. Einstein explains photoemission by hf=work function+maximum kinetic energy. Compton scattering transfers energy and momentum to an electron; wavelength increase is h/(m_ec)(1−cos θ).\n\nde Broglie assigns λ=h/p to particles. Heisenberg uncertainty limits simultaneous spreads in position and momentum, not instrument quality.",
            "hinglish": "Classical theory blackbody aur photoelectric threshold explain nahi kar paayi. Planck ne energy packets nhf liye. Photon ki energy ka ek part electron ko material se nikaalta hai, baaki kinetic. Compton scattering mein photon ki wavelength badh sakti hai.\n\nElectron bhi wave behaviour show karta hai, λ=h/p. Position aur momentum ki spreads ka product fundamental lower bound rakhta hai.",
            "examples": [
              {
                "question": "A 5 eV photon hits a material of work function 2 eV. Find maximum electron kinetic energy.",
                "solution": "Energy conservation gives 5−2=3 eV. Intensity affects emission rate, not maximum energy at fixed frequency in the elementary model.",
                "solutionHi": "5−2=3 eV. Same frequency mein intensity se electrons ki count badh sakti hai, maximum kinetic energy nahi.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "E=h\\nu,\\quad K_{\\max}=h\\nu-\\phi,\\quad \\lambda=h/p,\\quad \\Delta x\\Delta p\\geq\\hbar/2",
            "mnemonic": "Frequency sets energy; intensity sets photon count.",
            "meme": "Electron: I am a particle. Double-slit experiment: we need to talk."
          },
          {
            "title": "Schrödinger equation and particle in a box",
            "summary": "Wavefunction probability density is |ψ|². Boundary conditions quantize energy.",
            "summaryHi": "|ψ|² probability density hai. Boundaries ki wajah se allowed energy discrete hoti hai.",
            "english": "The time-dependent Schrödinger equation governs a nonrelativistic wavefunction. For time-independent potential, separate time factor exp(−iEt/ℏ) to get the stationary equation. A physical wavefunction is normalizable; |ψ|² integrates to one, and ψ obeys suitable boundary conditions.\n\nIn an infinite well of width L, ψ(0)=ψ(L)=0. Inside, ψ″+k²ψ=0, so ψ=A sin kx. The second boundary gives k=nπ/L (n=1,2,…). Normalization gives A=√(2/L); E=ℏ²k²/(2m). Ground-state energy is nonzero.",
            "hinglish": "Time-dependent equation wavefunction ka evolution batati hai. Potential time-independent ho to time part separate karke stationary equation milti hai. |ψ|² integrate karke 1 hona chahiye.\n\nInfinite well mein walls par ψ=0. Inside sine solution milta hai; L par zero hone se k=nπ/L. Normalize karne par √(2/L), energy n² ke proportional. n=0 allowed nahi kyunki wavefunction everywhere zero ho jayega.",
            "examples": [
              {
                "question": "If well width doubles, how does ground-state energy change?",
                "solution": "E₁ is proportional to 1/L². Doubling L makes E₁ one quarter. E₂/E₁=4 for the same well.",
                "solutionHi": "L double to energy 1/4. Same box mein E₂/E₁=4.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2}+V\\psi=E\\psi,\\quad E_n=\\frac{n^2h^2}{8mL^2}",
            "mnemonic": "Box: walls zero, n starts at one.",
            "image": "assets/particle-box.svg",
            "imageAlt": "Schematic second standing-wave state, nodes at 0, L/2 and L."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Electronic Materials",
        "chapters": [
          {
            "title": "Drude model and energy bands",
            "summary": "Drude models carrier collisions; periodic lattice creates allowed bands and gaps.",
            "summaryHi": "Drude mein collisions; periodic lattice allowed bands aur gaps banata hai.",
            "english": "Drude treats electrons as mobile carriers accelerated by an electric field and scattered with mean relaxation time τ. Conductivity σ=ne²τ/m. Quantum periodic potentials (Kronig–Penney model) allow ranges of energy separated by forbidden gaps due to wave interference. The valence and conduction bands determine conduction: metals have partially occupied bands or overlap, semiconductors a modest gap, insulators a large gap.\n\nThe E–k plot shows allowed energy versus wavevector. A direct gap has conduction minimum and valence maximum at the same k; an indirect gap needs momentum exchange, often via a phonon (quantized lattice vibration).",
            "hinglish": "Drude mein field electrons ko accelerate karta hai aur collision randomize karta hai; τ average relaxation time hai. Periodic potential mein electrons ke allowed energy ranges ke beech forbidden gap banta hai. Metals mein available nearby states, semiconductors mein chhota gap, insulators mein large gap.\n\nE–k graph se band extrema compare karo. Direct gap same k par, indirect mein phonon momentum help karta hai.",
            "examples": [
              {
                "question": "Why is a direct-gap material usually preferred for LEDs?",
                "solution": "An electron and hole can recombine with photon emission without needing a separate momentum-changing phonon in the direct transition, increasing radiative efficiency.",
                "solutionHi": "Direct gap mein electron-hole same k par recombine karke photon de sakte hain; phonon ki extra need nahi, light emission efficient hoti hai.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "\\sigma=\\frac{ne^2\\tau}{m},\\quad E_g=E_c-E_v",
            "mnemonic": "Direct = same k; indirect = momentum assistance.",
            "image": "assets/energy-bands.svg",
            "imageAlt": "Schematic metal overlap, semiconductor small gap, insulator larger gap."
          },
          {
            "title": "Density of states, Fermi level and effective mass",
            "summary": "DOS counts available states; Fermi function gives occupation probability. Curvature determines effective mass.",
            "summaryHi": "DOS states count karta hai; Fermi function occupancy. Band curvature se effective mass.",
            "english": "Density of states g(E) counts allowed states per energy interval (and often per volume). In equilibrium, occupancy is f(E)=1/[1+exp((E−E_F)/k_BT)]. At E=E_F the probability is 1/2 at nonzero temperature. At zero temperature states below E_F are filled and above empty. The carrier concentration depends on both DOS and occupation.\n\nEffective mass describes response to force in a band; in one dimension inverse mass is (1/ℏ²)d²E/dk². Holes are quasiparticles representing missing valence electrons and behave as positive charge carriers.",
            "hinglish": "DOS kitni seats available hain batata hai, Fermi function kitni seat occupied hone ka chance. E_F par chance 0.5. T=0 mein below filled, above empty. Carrier count DOS×occupancy se aata hai.\n\nEffective mass actual electron rest mass nahi, band mein force response ka measure hai. Hole missing electron ka useful positive carrier model hai.",
            "examples": [
              {
                "question": "Find occupation probability at E=E_F+k_BT.",
                "solution": "Exponent=1, so f=1/(1+e)≈0.269.",
                "solutionHi": "Exponent 1 hai, f≈0.269 yani 26.9%.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "f(E)=\\frac{1}{1+e^{(E-E_F)/(k_BT)}},\\quad \\frac{1}{m^*}=\\frac{1}{\\hbar^2}\\frac{d^2E}{dk^2}",
            "mnemonic": "DOS = seats; Fermi function = chance a seat is occupied."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Semiconductors",
        "chapters": [
          {
            "title": "Intrinsic, extrinsic and carrier transport",
            "summary": "Intrinsic n=p; doping changes majority carriers and Fermi level. Drift follows field; diffusion follows concentration gradient.",
            "summaryHi": "Intrinsic n=p; doping majority carrier badalta hai. Drift field se, diffusion concentration difference se.",
            "english": "An intrinsic semiconductor has equal electron and hole concentrations. Donor dopants create n-type material with majority electrons; acceptors create p-type with majority holes. Bulk material remains approximately neutral. Under nondegenerate thermal equilibrium np=n_i². Fermi level generally shifts toward conduction band for n-type and toward valence band for p-type; temperature changes carrier populations.\n\nDrift current comes from applied field; diffusion from carrier gradients. Conventional electron drift current is along field because electron charge and velocity are both negative relative to field. Conductivity q(nμ_n+pμ_p).",
            "hinglish": "Pure semiconductor mein electrons aur holes equal. Donor n-type, acceptor p-type. Doping se bulk electrically charged nahi ho jata. Equilibrium mein np=n_i². n-type mein Fermi level conduction ke paas, p-type valence ke paas.\n\nDrift electric field se; diffusion high concentration se low ki taraf. Mobility batati hai carrier kitni easily move karta hai. Conductivity dono carriers ke contributions ka sum hai.",
            "examples": [
              {
                "question": "At equilibrium n_i=10¹⁰ cm⁻³ and n=10¹⁶ cm⁻³. Find p.",
                "solution": "p=n_i²/n=10²⁰/10¹⁶=10⁴ cm⁻³, assuming nondegenerate equilibrium.",
                "solutionHi": "p=10²⁰/10¹⁶=10⁴ cm⁻³. Electron majority aur hole minority.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "np=n_i^2,\\quad \\sigma=q(n\\mu_n+p\\mu_p),\\quad J_{n,\\mathrm{diff}}=qD_n\\frac{dn}{dx}",
            "mnemonic": "Donor → electron; acceptor → hole."
          },
          {
            "title": "Junctions and optoelectronic devices",
            "summary": "Depletion region creates a barrier. Forward bias lowers barrier; reverse raises it. Light can generate or recombine carriers.",
            "summaryHi": "Depletion barrier banata hai. Forward mein barrier kam, reverse mein zyada. Light carriers generate kar sakti hai.",
            "english": "At a pn junction, majority carriers diffuse and recombine, leaving fixed ionized donors and acceptors. Their field opposes diffusion at equilibrium. Forward bias reduces the barrier and raises current; reverse bias increases depletion width with small minority current before breakdown. A heterojunction joins dissimilar semiconductors. Metal–semiconductor contacts may be rectifying Schottky or low-resistance Ohmic.\n\nA photoconductor changes conductivity in light, a photodiode detects light, a solar cell delivers power through photovoltaic separation of carriers, and an LED emits photons during radiative recombination.",
            "hinglish": "p aur n join hone par carriers diffuse/recombine; fixed ions depletion aur built-in field banate hain. Forward bias barrier kam karta hai; reverse barrier aur depletion badhata hai. Heterojunction alag materials ka junction. Schottky rectifying; Ohmic nearly nonrectifying contact.\n\nLight se photoconductor ki conductivity badalti hai, photodiode signal deta hai, solar cell electrical power aur LED electrical energy se light deta hai.",
            "examples": [
              {
                "question": "Explain depletion formation and compare forward/reverse bias.",
                "solution": "Diffusion removes mobile carriers near junction, exposing fixed charged ions. Their field balances diffusion at equilibrium. Forward voltage reduces built-in barrier; reverse increases it and widens depletion. The ideal diode equation models exponential forward current.",
                "solutionHi": "Carriers diffuse karke recombine; fixed ions se field banta hai. Equilibrium mein drift diffusion balance. Forward barrier kam, reverse barrier zyada.",
                "source": "Related PYQ topic • BEEE Dec 2025, 40011 Q7, OCR draft (cross-subject)"
              }
            ],
            "formula": "I=I_s\\left(e^{qV/(\\eta k_BT)}-1\\right)",
            "mnemonic": "Forward frees flow; reverse resists.",
            "image": "assets/pn-junction.svg",
            "imageAlt": "PN junction: fixed negative acceptors on p side, fixed positive donors on n side; field points n to p."
          }
        ]
      },
      {
        "id": "u4",
        "title": "Lasers",
        "chapters": [
          {
            "title": "Einstein coefficients and population inversion",
            "summary": "Absorption raises energy; spontaneous emission random; stimulated emission coherent. Inversion enables gain.",
            "summaryHi": "Absorption upar, spontaneous random, stimulated coherent. Inversion se gain.",
            "english": "Absorption takes an atom from lower to upper state using photon energy hν. Spontaneous emission occurs without external trigger, while stimulated emission produces a photon matching the stimulating mode. Rates are N₁B₁₂ρ, N₂A₂₁ and N₂B₂₁ρ respectively. Thermal equilibrium gives g₁B₁₂=g₂B₂₁ and A₂₁/B₂₁=8πhν³/c³ for spectral density per frequency.\n\nLaser gain needs N₂/g₂>N₁/g₁. Pumping supplies energy; a metastable level helps sustain inversion. Two-level pumping cannot sustain inversion in the usual steady-state model; three-level requires substantial pumping, four-level empties lower laser level readily.",
            "hinglish": "Absorption photon lekar atom ko excited state mein bhejta hai. Spontaneous emission apne aap, stimulated emission incoming photon ke matching mode mein hoti hai. Einstein coefficients transition rates batate hain.\n\nInversion mein upper state ka population per degeneracy lower se zyada. Pumping energy deta hai; metastable state longer lifetime. Two-level steady pumping se inversion mushkil, three-level mein threshold high, four-level mein lower level jaldi empty.",
            "examples": [
              {
                "question": "Distinguish the three radiation processes and explain the Einstein relations.",
                "solution": "Define each process and write its rate. Balance absorption against both emissions at thermal equilibrium using Boltzmann populations; comparing with Planck spectral density yields the two stated relations. Stimulated emission provides optical gain when inversion holds.",
                "solutionHi": "Teen rates likho; thermal equilibrium mein absorption=spontaneous+stimulated. Boltzmann populations aur Planck spectrum compare karne par Einstein relations milte hain. Inversion se gain.",
                "source": "Adapted topic • Physics-I Dec 2018, 24003 Q5(b), older scheme OCR draft"
              }
            ],
            "formula": "g_1B_{12}=g_2B_{21},\\quad A_{21}/B_{21}=8\\pi h\\nu^3/c^3",
            "mnemonic": "A = spontaneous; B = field-driven.",
            "image": "assets/laser-levels.svg",
            "imageAlt": "Generic four-level laser energy-level diagram, not equipment instructions."
          },
          {
            "title": "Ruby, He–Ne and semiconductor lasers",
            "summary": "Ruby is solid-state; He–Ne is gas; diode laser uses carrier recombination. Lasers are directional, coherent and narrowband.",
            "summaryHi": "Ruby solid, He–Ne gas, diode mein carrier recombination. Laser directional, coherent, narrowband.",
            "english": "A laser has an active medium, pumping mechanism and optical feedback. Ruby uses chromium ions in aluminium oxide and a three-level transition; common red output near 694 nm. He–Ne uses helium-to-neon energy transfer and common 632.8 nm red transition. Semiconductor lasers use an active junction region with stimulated electron-hole recombination and optical feedback.\n\nHigh directionality, coherence and narrow linewidth enable communication, metrology, scanning and medical applications. This is an academic description, not a construction or operating guide; laser exposure can be hazardous.",
            "hinglish": "Laser ke three blocks: active medium, pumping aur feedback. Ruby mein chromium ions, three-level transition, red 694 nm. He–Ne mein helium energy neon ko transfer karta hai aur common output 632.8 nm. Diode laser mein electron-hole stimulated recombination.\n\nDirectionality aur coherence ki wajah se communication, measurement aur scanning mein use hota hai. Practical laser safety trained supervision mein hi. ",
            "examples": [
              {
                "question": "Compare Ruby and He–Ne lasers and describe the He–Ne energy-transfer principle.",
                "solution": "Ruby: solid chromium-doped medium, typically pulsed three-level system, ~694 nm. He–Ne: gas medium, helium excitation transfers energy to neon; population inversion in neon supports a red 632.8 nm transition. Both require gain and feedback.",
                "solutionHi": "Ruby solid, chromium medium aur three-level; He–Ne gas, helium se neon ko energy transfer aur inversion. Common red wavelengths 694 aur 632.8 nm.",
                "source": "Adapted topic • Physics-I Dec 2018, 24003 Q5(a), older scheme OCR draft"
              }
            ],
            "formula": "E=h\\nu=hc/\\lambda",
            "mnemonic": "Medium names tell you the active material.",
            "diagramFlow": [
              "Energy input",
              "Active medium / gain",
              "Optical feedback",
              "Laser output"
            ],
            "table": [
              [
                "Laser",
                "Active medium",
                "Typical wavelength"
              ],
              [
                "Ruby",
                "Cr³⁺ in Al₂O₃",
                "694.3 nm"
              ],
              [
                "He–Ne",
                "Helium–neon gas mixture",
                "632.8 nm"
              ],
              [
                "Semiconductor",
                "Direct-gap active junction",
                "Depends on material"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "beee",
    "title": "Basic Electrical and Electronics Engineering",
    "code": "25ESC-EE-101H",
    "semester": 1,
    "description": "Circuit laws, transformers, semiconductor devices and digital logic • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Electric Circuits",
        "chapters": [
          {
            "title": "DC networks and circuit theorems",
            "summary": "KCL balances current, KVL balances voltage. Thevenin replaces a linear network with voltage source and series resistance.",
            "summaryHi": "KCL mein currents balance; KVL mein voltages. Thevenin se network ek voltage source aur series resistance ban jata hai.",
            "english": "Voltage is potential difference (V), current is charge flow per second (A), resistance is opposition (Ω). Ideal R obeys v=iR, L obeys v=L di/dt, C obeys i=C dv/dt. Independent sources prescribe voltage or current; dependent sources depend on another circuit variable.\n\nKCL follows conservation of charge: sum of currents entering a node equals outgoing current. KVL follows the lumped-circuit voltage balance: algebraic sum around a closed loop is zero. Series elements share current; parallel branches share voltage. Voltage divider V_k=V R_k/ΣR; current divider for two parallel resistors I₁=I R₂/(R₁+R₂). Mesh analysis writes KVL in independent planar meshes; nodal analysis writes KCL using node voltages.\n\nSuperposition adds responses from independent sources one at a time (not powers). Turn off independent voltage sources by shorting and independent current sources by opening; dependent sources stay active. Thevenin voltage is open-circuit voltage, resistance is driving-point resistance with independent sources off (test source for dependent sources). Norton current is short-circuit current; R_N=R_Th.",
            "hinglish": "Voltage potential difference hai, current charge flow per second, resistance opposition. R mein V=IR, L mein changing current se voltage, C mein changing voltage se current.\n\nKCL node par incoming=outgoing; KVL loop mein signed voltages ka sum zero. Series current same, parallel voltage same. Mesh mein loop current assume karo aur KVL; nodal mein reference node choose karke KCL.\n\nSuperposition mein ek independent source ka effect nikaal kar responses add karo, power directly add nahi. Thevenin mein load hatao aur open voltage nikaalo; sources deactivate karke equivalent resistance (dependent ho to test source). Norton equivalent current source aur parallel resistance hai.",
            "examples": [
              {
                "question": "Explain Thevenin’s theorem using a 12 V source, 4 Ω series resistor and 8 Ω resistor across output, then attach a 4 Ω load.",
                "solution": "Open load: V_Th=12×8/(4+8)=8 V. Deactivate ideal voltage source: R_Th=4∥8=8/3 Ω. Load current=8/(8/3+4)=1.2 A. The equivalent predicts the original linear circuit’s terminal behavior.",
                "solutionHi": "Load hata kar voltage divider se 8 V. Source short karne par 4∥8=8/3 Ω. Load current 8/(8/3+4)=1.2 A.",
                "source": "Adapted concept • BEEE Dec 2025, 40011 Q3; original numerical values"
              }
            ],
            "formula": "\\sum I=0,\\quad \\sum V=0,\\quad I_L=\\frac{V_{Th}}{R_{Th}+R_L},\\quad I_N=V_{Th}/R_{Th}",
            "mnemonic": "KCL = junction; KVL = journey around loop.",
            "diagramFlow": [
              "Linear network",
              "Open-circuit voltage",
              "Equivalent series resistance",
              "Load"
            ],
            "meme": "Kirchhoff: every current has to account for itself."
          },
          {
            "title": "AC quantities and three-phase systems",
            "summary": "RMS sine value = peak/√2. Impedance combines resistance and reactance. Real power = VI cos φ.",
            "summaryHi": "Sine RMS peak/√2. Impedance R aur reactance combine karta hai. Real power VI cos φ.",
            "english": "A sinusoid v=V_m sin(ωt+θ), ω=2πf, T=1/f. Full-cycle mean is zero, half-wave average of positive half-cycle is 2V_m/π, RMS is V_m/√2 by averaging sin² over a cycle. Phasors represent amplitude and phase at common frequency. For series RLC, Z=R+j(ωL−1/ωC), I=V/Z. Inductor current lags voltage; capacitor current leads. Resonance occurs at equal reactances and series impedance is R.\n\nApparent power S=VI (VA), real P=VI cosφ (W), reactive Q=VI sinφ (var) with RMS quantities. Inductive loads often use capacitive compensation to reduce reactive demand. For balanced three-phase star, V_L=√3V_ph and I_L=I_ph; delta V_L=V_ph and I_L=√3I_ph. Total real power √3 V_L I_L cosφ.",
            "hinglish": "AC sine wave time ke saath change hoti hai. Frequency cycles/sec aur period ek cycle ka time. Full sine mean zero; RMS heating-equivalent DC value hai. Phasor angle se phase difference show hota hai. RLC mein net reactance X_L−X_C; resonance mein cancel. Inductor mein I lag, capacitor mein I lead.\n\nP useful average power, Q energy exchange, S voltage-current product. PF=P/S. Balanced star mein line voltage √3 times phase; delta mein line current √3 times phase. Three-phase power ke liye line quantities aur √3 use karo.",
            "examples": [
              {
                "question": "A balanced star load draws 10 A at line voltage 400 V and PF 0.8. Find phase voltage and power.",
                "solution": "Phase voltage=400/√3≈230.94 V. Phase current=10 A. P=√3×400×10×0.8≈5.54 kW.",
                "solutionHi": "Phase voltage ≈231 V. Current same 10 A. Power √3×400×10×0.8≈5.54 kW.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "V_{rms}=V_m/\\sqrt2,\\quad f_0=\\frac1{2\\pi\\sqrt{LC}},\\quad P=\\sqrt3 V_L I_L\\cos\\phi",
            "mnemonic": "ELI the ICE man: E leads I in L; I leads E in C.",
            "image": "assets/power-triangle.svg",
            "imageAlt": "Inductive load power triangle, P horizontal, Q vertical, S hypotenuse."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Transformers",
        "chapters": [
          {
            "title": "Working, EMF and equivalent circuit",
            "summary": "Mutual induction transfers AC energy. Turns ratio sets ideal voltage ratio; currents are inverse.",
            "summaryHi": "Mutual induction se AC energy transfer. Turns ratio voltage ratio deta hai; current inverse ratio.",
            "english": "A transformer contains windings magnetically coupled through a core. Alternating flux links both windings and induces EMF by Faraday’s law. With sinusoidal flux φ=φ_m sinωt, induced EMF magnitude peak Nωφ_m, RMS=2πfNφ_m/√2≈4.44fNφ_m. An ideal transformer has zero losses, zero leakage and infinite core permeability; practical devices have winding resistance, leakage reactance and finite magnetizing current.\n\nThe equivalent circuit uses series winding impedances and a shunt core-loss/magnetizing branch. Refer secondary impedance to primary by a² where a=N₁/N₂. For a lagging load, current lags terminal voltage and voltage drops include IR and jIX; leading loads can give negative regulation.",
            "hinglish": "Transformer mein changing core flux dono windings ko link karta hai. Faraday se e=−N dφ/dt; sine flux differentiate karke peak Nωφ_m aur RMS 4.44 fNφ_m. Ideal mein losses/leakage zero, practical mein winding resistance aur leakage hoti hai.\n\nSecondary impedance primary side refer karne ke liye a² multiply. Magnetizing branch core behaviour represent karti hai. Lagging load mein current voltage se piche, leading mein aage; voltage regulation negative bhi ho sakti hai.",
            "examples": [
              {
                "question": "An ideal 230/115 V transformer supplies 2 A on secondary. Find turns ratio and primary current.",
                "solution": "a=230/115=2. Ideal power balance V₁I₁=V₂I₂ gives I₁=1 A.",
                "solutionHi": "Turns ratio 2. Ideal power same, 230 I₁=115×2 se 1 A.",
                "source": "Related PYQ topic • BEEE Dec 2025, 40011 Q4; original numerical example"
              }
            ],
            "formula": "E=4.44fN\\Phi_m,\\quad a=N_1/N_2=V_1/V_2=I_2/I_1",
            "mnemonic": "More turns → more voltage, less current (ideal).",
            "image": "assets/transformer.svg",
            "imageAlt": "Conceptual core flux coupling primary and secondary windings."
          },
          {
            "title": "Losses, efficiency and transformer tests",
            "summary": "Core loss is approximately constant; copper loss varies with load squared. Maximum efficiency at equal losses.",
            "summaryHi": "Core loss approx constant; copper loss load² se. Maximum efficiency par dono equal.",
            "english": "Core losses include hysteresis and eddy currents; winding loss is I²R. Efficiency is output divided by input. At load fraction x and fixed PF, output=xS_rated PF; copper loss=x²P_cu,FL. Differentiating efficiency with respect to x gives maximum when x²P_cu,FL=P_core. Voltage regulation compares no-load and loaded secondary voltage at fixed primary voltage.\n\nOpen-circuit test conceptually estimates core loss and shunt parameters; short-circuit test estimates equivalent series impedance and copper loss at specified current. These are laboratory concepts only, not instructions to conduct energized tests.",
            "hinglish": "Core mein hysteresis aur eddy-current losses; winding mein I²R. Efficiency output/input. Fraction x ho to output x×rated VA×PF aur copper loss x²×full-load loss. Max efficiency jab variable copper loss=constant core loss. Regulation no-load aur load voltage ka difference hai.\n\nOC test core loss/shunt parameters ke liye, SC test series parameters/copper loss ke liye. Actual testing sirf supervised lab mein. ",
            "examples": [
              {
                "question": "A 25 kVA transformer has core loss 350 W and full-load copper loss 400 W. Calculate full-load efficiency at 0.8 PF and best load fraction.",
                "solution": "Output=25,000×0.8=20,000 W; loss=750 W. Efficiency=20,000/20,750×100≈96.39%. Best load fraction=√(350/400)=0.9354, or 23.39 kVA.",
                "solutionHi": "Output 20 kW, losses 750 W; efficiency 96.39%. Best fraction √0.875≈0.9354 yani 23.39 kVA.",
                "source": "Adapted • BEE Dec 2018, 3010 Q4(a), older scheme OCR draft"
              }
            ],
            "formula": "\\eta=\\frac{xS\\cos\\phi}{xS\\cos\\phi+P_i+x^2P_{cu}}\\times100\\%,\\quad x_{opt}=\\sqrt{P_i/P_{cu}}",
            "mnemonic": "OC → core; SC → copper (conceptually)."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Electronic Devices",
        "chapters": [
          {
            "title": "PN junction, rectifiers and LED",
            "summary": "A diode conducts preferentially in forward bias. Rectifiers convert alternating input to unidirectional output.",
            "summaryHi": "Diode forward mein easily conduct, reverse mein block (breakdown se pehle). Rectifier AC ko unidirectional banata hai.",
            "english": "Doping creates electron-rich n-type and hole-rich p-type material. Diffusion near the junction leaves fixed ions, creating depletion region and internal electric field. Forward bias reduces the barrier, reverse increases it. Diode current follows I_s(exp(V/(ηV_T))−1) in the ideal model; V_T=kT/q ≈25.9 mV at 300 K. A silicon diode does not have a perfectly fixed 0.7 V threshold.\n\nHalf-wave rectifier uses one half-cycle; full-wave rectification uses both half-cycles, with ripple frequency 2f. LED produces light via radiative recombination. Zener diode is designed for specified reverse breakdown behavior.",
            "hinglish": "Doping se n mein electrons aur p mein holes majority. Junction par diffusion ke baad fixed ions aur barrier. Forward mein barrier kam aur exponential current; reverse mein small leakage until breakdown. Silicon 0.7 V sirf approximate model hai.\n\nHalf-wave mein ek half, full-wave mein dono half cycles output same polarity mein. LED electron-hole recombination se glow karta hai. Zener reverse breakdown region ke liye design hota hai.",
            "examples": [
              {
                "question": "Explain PN junction formation and sketch the qualitative I–V characteristic.",
                "solution": "Draw p, depletion, n. At equilibrium the built-in field balances diffusion. On graph with V horizontal and I vertical, forward current rises exponentially, reverse current is small until breakdown. Label axes and bias regions.",
                "solutionHi": "p, depletion, n label karo. Built-in field diffusion balance karta hai. Graph V horizontal, I vertical; forward exponential rise aur reverse small current, breakdown ke baad magnitude badhta hai.",
                "source": "Adapted • BEEE Dec 2025, 40011 Q7, OCR draft"
              }
            ],
            "formula": "I=I_s(e^{V/(\\eta V_T)}-1),\\quad V_T=k_BT/q",
            "mnemonic": "PN: barrier first, bias next, graph last.",
            "image": "assets/pn-junction.svg",
            "imageAlt": "Depletion region with fixed ions and mobile majority carriers outside."
          },
          {
            "title": "BJT and MOSFET",
            "summary": "BJT is current-controlled in elementary circuit model; MOSFET gate voltage controls channel.",
            "summaryHi": "BJT model mein base current control; MOSFET gate voltage channel control.",
            "english": "A BJT has emitter, base and collector. In forward-active NPN, emitter-base junction forward biased, collector-base reverse biased; thin base allows most injected carriers to reach collector. I_E=I_C+I_B; β=I_C/I_B in active region. CB has low input impedance, CE gives current and voltage gain with inversion, CC is emitter follower with near-unity voltage gain. Cutoff and saturation are switching regions.\n\nMOSFET has insulated gate, source, drain and body; gate-source voltage controls channel conductivity. Enhancement NMOS forms conducting channel above threshold under appropriate bias. Cutoff, triode and saturation differ; MOSFET saturation is not the same as BJT saturation.",
            "hinglish": "BJT mein emitter carriers inject, thin base se zyada carriers collector tak. Active NPN mein BE forward aur BC reverse. I_E=I_C+I_B, beta current gain. CB low input impedance, CE gain aur inversion, CC buffer. Switch mein cutoff/saturation.\n\nMOSFET insulated gate electric field se channel control karta hai; gate voltage threshold cross hone par enhancement NMOS conduct kar sakta hai. MOSFET saturation aur BJT saturation same concept nahi.",
            "examples": [
              {
                "question": "A BJT in active mode has base current 40 μA and β=100. Find collector and emitter currents.",
                "solution": "I_C=100×40 μA=4 mA. I_E=4 mA+0.04 mA=4.04 mA.",
                "solutionHi": "Collector 4 mA. Emitter mein base add karo: 4.04 mA.",
                "source": "Related PYQ topic • BEEE Dec 2025, 40011 Q6; original numerical example"
              }
            ],
            "formula": "I_E=I_C+I_B,\\quad \\beta=I_C/I_B",
            "mnemonic": "CE = common emitter; CC = common collector; CB = common base."
          }
        ]
      },
      {
        "id": "u4",
        "title": "Digital Electronics",
        "chapters": [
          {
            "title": "Number systems and binary arithmetic",
            "summary": "Place value uses base powers. Two’s complement represents signed integers in fixed width.",
            "summaryHi": "Place value base ki powers; two’s complement fixed bits mein signed integers.",
            "english": "Binary, octal, decimal, hexadecimal have bases 2,8,10,16. Convert to decimal by summing digit×base^position. Convert integer from decimal by repeated division and reading remainders backwards. Three binary bits map to one octal digit, four to one hex digit. Binary addition carries when sum reaches two.\n\nIn fixed width, one’s complement flips bits; two’s complement flips then adds one. An n-bit signed two’s complement integer ranges from −2^(n−1) to 2^(n−1)−1. Discard carry beyond width for modular arithmetic; signed overflow occurs when result cannot be represented.",
            "hinglish": "Base 2,8,10,16 mein digits ki positional value hoti hai. Decimal conversion mein digit×base power add karo. Decimal se doosre base mein repeated division ke remainders reverse. Binary se octal 3-bit group, hex 4-bit group.\n\nOne’s complement bits flip; two’s mein flip+1. Signed n bits mein range fixed. Carry aur signed overflow alag hain.",
            "examples": [
              {
                "question": "Convert decimal 45 to binary, octal and hex; represent −45 in 8-bit two’s complement.",
                "solution": "45=32+8+4+1=101101₂. Group as 101 101 →55₈; 0010 1101 →2D₁₆. 8-bit +45=00101101; flip=11010010; +1=11010011.",
                "solutionHi": "45 ka binary 101101, octal 55, hex 2D. 8-bit 00101101 flip 11010010 aur +1 se 11010011.",
                "source": "Adapted concept • BEEE Dec 2025, 40011 Q8; original values"
              }
            ],
            "formula": "N=\\sum_i d_i b^i",
            "mnemonic": "Octal 3, hex 4; flip then add 1."
          },
          {
            "title": "Boolean algebra and logic gates",
            "summary": "AND needs both, OR at least one, XOR inputs differ. NAND and NOR are universal.",
            "summaryHi": "AND dono 1; OR koi bhi 1; XOR different inputs. NAND/NOR universal.",
            "english": "Boolean variables take 0 or 1. AND is multiplication, OR is +, NOT complement. De Morgan: overline(AB)=Ā+B̄ and overline(A+B)=ĀB̄. Identity, complement, absorption and distributive laws simplify expressions. SOP ORs product terms; POS ANDs sum terms. For inputs 00,01,10,11, AND gives 0001, OR 0111, XOR 0110, XNOR 1001, NAND 1110 and NOR 1000.\n\nNAND alone gives NOT by tying both inputs, AND by complementing NAND output, OR by NAND of complemented inputs. NOR gives NOT similarly, OR by complementing NOR output and AND by NOR of complemented inputs. Since NOT, AND and OR are functionally complete, NAND and NOR are universal.",
            "hinglish": "Boolean mein sirf 0/1. AND multiply, OR plus, NOT flip. De Morgan mein complement andar jaane par AND/OR swap. SOP mein products ka OR; POS mein sums ka AND. Truth table 00,01,10,11 sequence mein AND 0001, OR 0111, XOR 0110, XNOR 1001.\n\nNAND ke same inputs se NOT, NAND output invert se AND, inverted inputs NAND se OR. NOR se bhi same logic ke dual constructions bante hain. Isliye dono universal hain.",
            "examples": [
              {
                "question": "Show why NAND is a universal gate.",
                "solution": "Use NAND(A,A)=NOT A. NAND(NAND(A,B),NAND(A,B))=AB. NAND(NAND(A,A),NAND(B,B))=A+B by De Morgan. Thus all basic operations are available.",
                "solutionHi": "Same inputs NAND se NOT. NAND output ko NAND se invert karo to AND. Dono inputs invert karke NAND lagao to OR. Isliye universal.",
                "source": "Adapted • BEEE Dec 2025, 40011 Q9, OCR draft"
              }
            ],
            "formula": "\\overline{AB}=\\bar A+\\bar B,\\quad \\overline{A+B}=\\bar A\\bar B",
            "mnemonic": "XOR = exactly one for two inputs.",
            "meme": "NAND: I can be anything. Boolean algebra: correct.",
            "table": [
              [
                "A",
                "B",
                "AND",
                "OR",
                "XOR",
                "NAND",
                "NOR",
                "XNOR"
              ],
              [
                "0",
                "0",
                "0",
                "0",
                "0",
                "1",
                "1",
                "1"
              ],
              [
                "0",
                "1",
                "0",
                "1",
                "1",
                "1",
                "0",
                "0"
              ],
              [
                "1",
                "0",
                "0",
                "1",
                "1",
                "1",
                "0",
                "0"
              ],
              [
                "1",
                "1",
                "1",
                "1",
                "0",
                "0",
                "0",
                "1"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "pps",
    "title": "Programming for Problem Solving",
    "code": "25ESC-CSE-101H",
    "semester": 1,
    "description": "Computer systems, algorithms and C programming • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Computer Fundamentals",
        "chapters": [
          {
            "title": "Computer architecture, memory and software",
            "summary": "CPU executes instructions; memory stores data. RAM is volatile; secondary storage persists.",
            "summaryHi": "CPU instructions execute, memory data store. RAM volatile; storage persistent.",
            "english": "Input devices supply data; CPU control unit coordinates execution, ALU performs arithmetic/logic, registers hold immediate values. Output communicates results. Computers differ by workload and scale: personal, servers, embedded and high-performance systems. They process precisely but need valid instructions and data.\n\nMemory hierarchy trades speed, cost and capacity: registers, cache, RAM, secondary storage. RAM typically loses contents without power; ROM is nonvolatile. 1 byte=8 bits; KiB=1024 bytes, kB=1000 bytes. System software (OS, drivers, translators) manages resources; application software serves user tasks. OS schedules processes, manages memory, files and devices.",
            "hinglish": "Input se data aata hai; CPU control unit instructions coordinate karti hai, ALU calculations, registers immediate values. Output result deta hai. Computer fast hai par galat input/logic se galat result.\n\nRegisters/cache fast small, RAM working area, SSD storage. RAM power off par usually lose, ROM nonvolatile. Byte=8 bits; KiB 1024 bytes. OS hardware resources manage karta hai; applications user ka kaam karti hain.",
            "examples": [
              {
                "question": "Compare RAM, cache and SSD.",
                "solution": "Cache is small and fast near CPU; RAM is larger volatile working memory; SSD is nonvolatile storage, slower than RAM. CPU benefits from locality via cache.",
                "solutionHi": "Cache CPU ke paas fast small, RAM running programs ke liye volatile, SSD long-term storage. Cache frequently/recently accessed data fast deta hai.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "1\\,\\mathrm{KiB}=1024\\,\\mathrm{B}=8192\\,\\mathrm{bits}",
            "mnemonic": "Registers → cache → RAM → SSD: capacity rises, speed generally falls.",
            "diagramFlow": [
              "Input",
              "CPU (CU + ALU)",
              "Memory / storage",
              "Output"
            ]
          },
          {
            "title": "Number systems and character codes",
            "summary": "Binary groups map to octal/hex. BCD encodes decimal digits; Gray changes one bit between successive values.",
            "summaryHi": "Binary grouping se octal/hex. BCD har decimal digit code karta hai; Gray mein neighbours ek bit differ.",
            "english": "A positional representation uses base powers. Binary uses 0 and 1, octal 0–7, hex 0–9,A–F. Convert decimal integer by repeated division; binary addition 1+1=10₂. ASCII originally uses 7 bits for characters; EBCDIC is a distinct 8-bit family. BCD encodes each decimal digit in 4 bits, unlike pure binary. Excess-3 adds 3 to each decimal digit before encoding. Gray code g=b XOR (b shifted right once); adjacent reflected Gray values differ in one bit.",
            "hinglish": "Base powers se numeric value. Decimal se binary divide by 2; hex groups of 4. ASCII character code hai (A=65), EBCDIC alag coding family. BCD mein 25 ke digits 2 aur 5 separately encode, direct binary nahi. Excess-3 mein har digit +3. Gray code b XOR (b>>1), consecutive numbers mein one-bit change.",
            "examples": [
              {
                "question": "Encode decimal 25 in binary, BCD and Excess-3.",
                "solution": "25=11001₂. BCD=0010 0101. Excess-3: digits 2+3=5 and 5+3=8 →0101 1000.",
                "solutionHi": "Binary 11001. BCD 0010 0101. Excess-3 mein 5 aur 8 encode: 0101 1000.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "g=b\\oplus(b\\gg1)",
            "mnemonic": "BCD = digit-by-digit, not whole number."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Problem-solving Techniques",
        "chapters": [
          {
            "title": "Algorithms, flowcharts and pseudocode",
            "summary": "Algorithm is a finite unambiguous plan; flowchart visualizes decisions; pseudocode expresses the plan in structured text.",
            "summaryHi": "Algorithm finite clear plan; flowchart visual; pseudocode structured text.",
            "english": "Problem solving begins with defining inputs, outputs and constraints. Design a finite sequence of effective steps, test normal and edge cases, then implement. Algorithm is language independent; program is executable implementation. Flowchart uses terminator (oval), process (rectangle), input/output (parallelogram), decision (diamond), arrows for control flow. Pseudocode describes sequence, selection and repetition without language-specific syntax. A dry run records variable values at each step.",
            "hinglish": "Pehle problem, input/output aur constraints samjho. Algorithm clear finite steps hai; program language mein implementation. Flowchart oval start/end, rectangle process, diamond decision, parallelogram I/O aur arrows direction. Pseudocode readable logic hai. Dry run mein variables trace karke edge cases check karo.",
            "examples": [
              {
                "question": "Compare flowchart and pseudocode for determining whether a number is even.",
                "solution": "Both read n and test n mod 2=0. Flowchart: Start → Input n → decision n%2=0 → print even/odd → End. Pseudocode: READ n; IF n MOD 2 = 0 THEN PRINT even ELSE PRINT odd; END IF.",
                "solutionHi": "Dono same logic. Flowchart diamond mein n%2==0; yes even, no odd. Pseudocode IF condition ke saath text mein likho.",
                "source": "Adapted • PPS May 2025, 3011 Q2, older scheme OCR draft"
              }
            ],
            "mnemonic": "Input → process → output → test.",
            "diagramFlow": [
              "Start",
              "Read n",
              "Decision: n even?",
              "Print result",
              "End"
            ]
          },
          {
            "title": "Languages, translation and errors",
            "summary": "Compiler translates source, linker resolves symbols, loader starts executable. Syntax and logic errors differ.",
            "summaryHi": "Compiler translate, linker symbols resolve, loader executable start. Syntax vs logic error alag.",
            "english": "Machine code is processor-specific, assembly uses mnemonics, high-level languages abstract hardware. Assembler translates assembly. Compiler produces lower-level code, interpreter executes via an interpreter runtime; implementations can combine approaches. C build stages typically preprocess includes/macros, compile to assembly, assemble object code, link libraries/objects, then load/run executable. Syntax errors violate grammar; linker errors can arise from undefined symbols; runtime failures occur during execution; logical errors produce wrong results despite running. Use diagnostics, debugger and tests.",
            "hinglish": "Machine code CPU ke instructions; assembly mnemonics; high-level readable. Assembler assembly translate karta hai. Compiler source ko lower-level code; interpreter runtime mein execute. C build: preprocessing, compilation, assembly, linking, execution. Syntax grammar mistake, linker missing definition, runtime execution failure, logic wrong answer. Compiler warnings aur test cases ignore mat karo.",
            "examples": [
              {
                "question": "Why does a program compile but give wrong average of 3 and 4 as 3?",
                "solution": "If integer arithmetic computes (3+4)/2, integer division truncates to 3. Use (3+4)/2.0 for 3.5. This is a logic/type-choice issue, not a syntax error.",
                "solutionHi": "Integer division 7/2=3. 2.0 use karne par 3.5. Code valid tha par type choice wrong.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Preprocess → compile → assemble → link.",
            "diagramFlow": [
              "Source .c",
              "Preprocessor",
              "Compiler / assembler",
              "Object .o",
              "Linker",
              "Executable"
            ],
            "meme": "Compiler: zero errors. Test case: not so fast."
          }
        ]
      },
      {
        "id": "u3",
        "title": "C Programming Fundamentals",
        "chapters": [
          {
            "title": "C syntax, types, I/O and control flow",
            "summary": "Types define values; use matching format specifiers. Conditions branch; loops repeat.",
            "summaryHi": "Data type value decide karta hai; format match. Conditions branch, loops repeat.",
            "english": "C was developed in the 1970s and supports structured procedural programming. A typical program includes headers and main. Tokens include keywords, identifiers, constants, string literals, operators and punctuators. Types include char, int, float, double, arrays, pointers, structures. Exact sizes are implementation-dependent. A cast requests conversion; integer promotion and usual arithmetic conversions affect expressions. printf format %d for int, %f for double; scanf %d for int pointer, %lf for double pointer.\n\nOperators: arithmetic, relational, logical, bitwise, assignment, conditional ?:, increment/decrement. Precedence groups expressions, associativity resolves equal precedence; neither always defines evaluation order. if/else and switch select branches; for/while are pre-test loops, do-while post-test. break exits nearest loop/switch; continue skips to next iteration. Avoid undefined behavior such as unsequenced modifications.",
            "hinglish": "C mein header, main aur statements hote hain. Tokens keywords, identifiers, constants, literals aur operators. char/int/float/double alag types; size compiler/platform par depend. Cast conversion request karta hai. printf mein %d int; scanf mein int ka address &x.\n\nOperators ka precedence expression grouping batata hai, evaluation order zaroori nahi. if/else decisions, switch discrete integral cases. for/while condition pehle, do-while body at least once. break nearest loop/switch se bahar, continue next iteration.",
            "examples": [
              {
                "question": "Compare for, while and do-while; write a loop to sum 1 through n.",
                "solution": "for is convenient for known iteration structure; while for condition-controlled repetition; do-while executes at least once. For n=5, sum starts 0 and adds 1,2,3,4,5 to get 15. Use a sufficiently wide type for large n.",
                "solutionHi": "Known count par for, condition-based par while, at least once do-while. n=5 par sum 0→1→3→6→10→15.",
                "source": "Adapted concept • PPS May 2025, 3011 Q4, OCR draft"
              }
            ],
            "mnemonic": "while checks first; do-while acts first.",
            "code": "#include <stdio.h>\nint main(void) {\n    int n = 5, sum = 0;\n    for (int i = 1; i <= n; ++i) sum += i;\n    printf(\"%d\\n\", sum);\n    return 0;\n}",
            "language": "C"
          },
          {
            "title": "Arrays, strings, searching and sorting",
            "summary": "Arrays store same-type elements at contiguous addresses. C strings end in NUL; binary search needs sorted input.",
            "summaryHi": "Array same-type contiguous elements; C string NUL par end; binary search sorted array maangta hai.",
            "english": "Array indices run from 0 to n−1; out-of-range access is undefined. A 2-D C array is stored row-major as arrays of rows. A string is a char array ending with a NUL character; strlen excludes NUL, strcmp returns negative/zero/positive, strcpy requires sufficient destination space. Use bounded input and avoid unsafe copying.\n\nLinear search scans each element, O(n). Binary search repeatedly halves sorted range, O(log n). Bubble sort swaps adjacent out-of-order elements over passes, O(n²) worst case and O(n) best with early stop. For matrix multiplication A(m×n) B(n×p), result C(m×p) with sum over shared n.",
            "hinglish": "Index 0 se n−1; bahar access undefined. 2D arrays row-major. String char array hai aur end mein NUL; strlen terminator count nahi karta. strcmp equality par zero; destination capacity check karo.\n\nLinear search ek-ek item, binary search sorted array ka half eliminate, bubble sort adjacent swap. Matrix multiplication mein inner dimensions match aur row-column products add.",
            "examples": [
              {
                "question": "Trace binary search for 7 in [1,3,5,7,9].",
                "solution": "Start lo=0, hi=4, mid=2, a[mid]=5<7 → lo=3. mid=3, a[mid]=7 → found at index 3. Sorted order justifies discarding the lower half.",
                "solutionHi": "lo=0 hi=4 mid=2 value 5, target bada so lo=3. mid=3 value 7, found. Sorted hona necessary.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Binary search: sorted first, halve second.",
            "code": "int find(const int a[], int n, int x) {\n    int lo = 0, hi = n - 1;\n    while (lo <= hi) {\n        int mid = lo + (hi - lo) / 2;\n        if (a[mid] == x) return mid;\n        if (a[mid] < x) lo = mid + 1;\n        else hi = mid - 1;\n    }\n    return -1;\n}"
          }
        ]
      },
      {
        "id": "u4",
        "title": "Advanced C Programming",
        "chapters": [
          {
            "title": "Functions, recursion, pointers and storage classes",
            "summary": "C passes arguments by value; pointer parameters enable caller modification. Recursion needs base case.",
            "summaryHi": "C pass-by-value hai; pointer se caller data change. Recursion mein base case.",
            "english": "Function declaration gives signature, definition body, call invokes it. All C arguments are passed by value; passing an address copies a pointer that can modify the pointed-to object. Array parameters adjust to pointers, so size is passed separately. Recursion calls the same function directly/indirectly; base case terminates and progress moves toward it. Factorial n!=n(n−1)! with 0!=1.\n\nA pointer stores an address; * dereferences, & obtains address. Pointer arithmetic is defined within the same array and one-past (not dereferenced). void* is generic object pointer. Macros preprocess tokens; parenthesize expressions and avoid side effects. auto block variables typically automatic, static retains lifetime, extern declares external linkage where applicable, register is a historical hint.",
            "hinglish": "Function prototype signature, definition body aur call execution. C mein har argument value se copy hota hai; address pass karne par pointer ki copy se original object modify kar sakte hain. Array parameter pointer ban jata hai, length separately do. Recursion mein base case aur har call progress.\n\n& address, * dereference. Pointer arithmetic same array bounds mein. void* generic object pointer. Macro text replacement hai; parentheses lagao, side effects avoid. static local lifetime poore program ki; auto block lifetime; extern external declaration; register hint. ",
            "examples": [
              {
                "question": "Explain recursion and trace factorial(4).",
                "solution": "fact(4)=4×fact(3)=4×3×fact(2)=4×3×2×fact(1)=4×3×2×1×fact(0)=24. Each call reduces n. Base returns 1. Iteration uses a loop instead of call stack; both O(n) time, naive recursion O(n) stack.",
                "solutionHi": "4→3→2→1→0 calls, base 1; return hote hue multiply: 1,2,6,24. Base na ho to recursion terminate nahi hogi.",
                "source": "Adapted concept • PPS May 2025, 3011 Q6, OCR draft"
              }
            ],
            "formula": "n!=n(n-1)!,\\quad 0!=1",
            "mnemonic": "Base case + smaller problem = recursion.",
            "code": "unsigned long long factorial(unsigned n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1); // use only small n to avoid overflow\n}"
          },
          {
            "title": "Structures, files, dynamic memory and complexity",
            "summary": "struct holds all fields; union shares storage. Allocate/check/free heap memory; check file operations.",
            "summaryHi": "struct sab fields, union shared storage. Heap allocate/check/free; files errors check.",
            "english": "Structures group heterogeneous fields; arrays of structures store records; union members overlap storage. A self-referential structure can contain a pointer to the same struct type, enabling a linked list. malloc reserves uninitialized bytes, calloc zero-initializes bytes, realloc changes allocation (use temporary pointer), free releases it. Check allocation failure and avoid use-after-free, double-free and leaks.\n\nFILE* is a stream handle. fopen opens with mode such as r or w (w truncates); check NULL, read/write via standard functions, check return values, fclose. Text and binary formats differ. fread/fwrite return number of complete items transferred. Complexity counts growth: O(1), O(log n), O(n), O(n²); auxiliary space excludes input storage by usual convention.",
            "hinglish": "struct alag-alag fields ek record mein; union mein memory overlap. Self-referential struct next pointer se linked list banata hai. malloc uninitialized, calloc bytes zero, realloc size change (temp pointer), free release. NULL check, freed memory access nahi.\n\nfopen FILE* deta hai, r read, w overwrite/truncate; NULL aur read/write returns check, fclose. Text/binary difference. Time complexity input size ke saath operations ka growth; auxiliary space extra memory.",
            "examples": [
              {
                "question": "Design a structure for a student and explain why an array of structures is useful.",
                "solution": "A struct holds roll and marks together. An array holds multiple student records, so records[i].marks accesses one student’s marks. Unlike union, both fields retain values.",
                "solutionHi": "Roll aur marks ek struct mein. Array se multiple students store; records[i].marks direct access. Union ke unlike dono fields simultaneously valid.",
                "source": "Adapted concept • PPS May 2025, 3011 Q8, OCR draft"
              }
            ],
            "mnemonic": "Allocate → check → use → free; open → check → read/write → close.",
            "code": "struct Student { int roll; float marks; };\nstruct Student records[2] = {{1, 82.0f}, {2, 91.0f}};"
          }
        ]
      }
    ]
  },
  {
    "id": "chem",
    "title": "Engineering Chemistry",
    "code": "25BSC-CH-101H",
    "semester": 1,
    "description": "Atomic structure, stereochemistry, water chemistry and spectroscopy • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Atomic and Molecular Structure",
        "chapters": [
          {
            "title": "Atomic orbitals and periodic properties",
            "summary": "Quantum numbers specify an orbital/electron. Effective nuclear charge drives periodic trends.",
            "summaryHi": "Quantum numbers electron state batate hain. Effective nuclear charge se trends samjho.",
            "english": "The principal quantum number n describes shell, l=0,…,n−1 describes subshell shape, m_l=−l,…,+l describes orientation, and m_s=±1/2 describes spin. Pauli excludes identical sets of four quantum numbers in one atom; Hund fills degenerate orbitals singly before pairing; Aufbau approximates filling low-energy orbitals first (exceptions exist).\n\nShielding by other electrons reduces effective nuclear charge Z_eff. Across a period atomic radius generally falls and ionization energy rises; down a group radius generally increases and ionization energy decreases. Electron affinity measures energy change on electron attachment; electronegativity measures attraction of shared electron density. Polarizability increases when electron cloud is easier to distort. Oxidation state is a formal charge bookkeeping assignment, not necessarily an actual atomic charge.",
            "hinglish": "n shell, l subshell shape, m_l orientation, m_s spin. Pauli: ek atom mein same four numbers nahi; Hund: equal energy orbitals pehle singly fill. Aufbau lower energy first, exceptions hain.\n\nShielding se nucleus ki attraction kam feel hoti hai. Period across radius generally kam aur IE badhti; group down opposite. Electron affinity electron attach karne ki energy change, electronegativity bond electrons pull karne ki tendency. Polarizability electron cloud distort hone ki ease. Oxidation number formal bookkeeping hai.",
            "examples": [
              {
                "question": "Explain why sodium has a larger atomic radius than chlorine in the same period.",
                "solution": "Both add electrons to the third shell, but chlorine has greater nuclear charge while shielding does not fully compensate. Greater effective attraction contracts the electron cloud.",
                "solutionHi": "Dono third shell mein electrons add karte hain, chlorine mein nuclear charge zyada aur shielding poora compensate nahi karti. Isliye radius smaller.",
                "source": "Related PYQ topic • Chemistry May 2019, 3006 Q3; original example"
              }
            ],
            "formula": "Z_{eff}\\approx Z-S",
            "mnemonic": "Across a period: Z_eff up, radius generally down.",
            "meme": "Chemistry student: I know the answer. Examiner: explain the mechanism."
          },
          {
            "title": "Molecular orbitals, crystal field and solid bands",
            "summary": "Bond order=(bonding−antibonding)/2. Unpaired electrons imply paramagnetism. Crystal fields split d orbitals.",
            "summaryHi": "Bond order=(bonding−antibonding)/2. Unpaired electron se paramagnetism. Crystal field d orbitals split.",
            "english": "Atomic orbitals combine into bonding (lower energy) and antibonding (higher energy) molecular orbitals; fill using Pauli and Hund. In O₂, two unpaired π* electrons explain paramagnetism, bond order 2. Heteronuclear molecules have unequal atomic orbital energies; NO has 11 valence electrons and one unpaired electron, bond order 2.5 in the standard qualitative MO model. Conjugated butadiene has four π MOs with four π electrons; benzene has six π MOs, three bonding occupied by six electrons.\n\nLigands split metal d orbitals: octahedral lower t₂g and upper e_g; Δ depends on ligand, oxidation state and metal. High spin favors unpaired electrons if pairing is costly; low spin if splitting dominates. Solid bands form from many atomic levels. Doping modifies carrier concentration. Schottky defects are paired vacancies preserving stoichiometry; Frenkel defects displace an ion to an interstitial.",
            "hinglish": "Bonding MO lower energy, antibonding higher. Electrons fill karo; bond order se net bond strength ka idea. O₂ ke π* mein two unpaired electrons, isliye paramagnetic; NO mein one unpaired aur BO 2.5. Butadiene ke four π orbitals, benzene ke six π orbitals.\n\nOctahedral ligands d-orbitals split karte hain: t₂g lower, e_g upper. Δ aur pairing energy decide high/low spin. Solid mein levels bands bante hain; doping carriers badalti hai. Schottky vacancy pair, Frenkel ion site se interstitial mein shift.",
            "examples": [
              {
                "question": "Predict bond order and magnetic nature of NO in the elementary MO model.",
                "solution": "NO has 11 valence electrons. Counting 8 bonding and 3 antibonding electrons gives (8−3)/2=2.5. One π* electron is unpaired, so NO is paramagnetic.",
                "solutionHi": "NO 11 valence electrons; 8 bonding aur 3 antibonding, BO 2.5. Ek unpaired electron hone se paramagnetic.",
                "source": "Adapted • Chemistry May 2019, 3006 Q2(b), older scheme OCR draft"
              }
            ],
            "formula": "BO=\\frac{N_b-N_a}{2}",
            "mnemonic": "Bonding adds, antibonding subtracts; unpaired → paramagnetic.",
            "diagramFlow": [
              "Atomic orbitals",
              "Bonding MO (lower)",
              "Antibonding MO (higher)"
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "Stereochemistry and Organic Reactions",
        "chapters": [
          {
            "title": "Isomers, chirality and conformations",
            "summary": "Constitutional isomers differ in connectivity; stereoisomers differ in space. R/S uses CIP priority.",
            "summaryHi": "Structural isomers connectivity alag; stereoisomers space arrangement alag. R/S CIP priority se.",
            "english": "Enantiomers are nonsuperimposable mirror images, usually equal ordinary physical properties in achiral environments but opposite optical rotation under identical conditions. Diastereomers are stereoisomers not related as mirror images. A tetrahedral atom with four distinct groups may be a stereocentre; check overall symmetry (meso compounds can be achiral). CIP priorities compare atomic number then successive atoms; view lowest priority away: clockwise 1→2→3 is R, counterclockwise S. R/S does not determine sign of optical rotation.\n\nConformers arise from bond rotation without changing connectivity. Staggered ethane is lower energy than eclipsed; butane anti is lowest, gauche local minimum, fully eclipsed methyl-methyl highest. Newman projection looks along a C–C bond.",
            "hinglish": "Connectivity different ho to structural isomer; same connectivity but 3D alag ho to stereoisomer. Enantiomers mirror image hain jo overlap nahi hote; diastereomers mirror pair nahi. Four different groups wala carbon often stereocentre; symmetry bhi check. CIP mein atomic number priority, lowest group peeche. Clockwise R, anticlockwise S. Optical rotation ka sign R/S se predict nahi.\n\nSingle bond rotation se conformers. Ethane staggered stable; butane anti sabse stable, gauche thoda higher, fully eclipsed highest. Newman projection bond axis se view hai.",
            "examples": [
              {
                "question": "Compare anti, gauche and eclipsed conformations of n-butane.",
                "solution": "Anti has methyl groups 180° apart and lowest steric interaction. Gauche at 60° has more interaction. Eclipsed arrangements have torsional strain; methyl-methyl eclipsed at 0° has highest energy.",
                "solutionHi": "Anti 180° par methyl far, lowest energy. Gauche 60° par thoda repulsion. Eclipsed mein torsional strain; methyl-methyl overlap highest.",
                "source": "Adapted • Chemistry May 2019, 3006 Q4(a), older scheme OCR draft"
              }
            ],
            "mnemonic": "Lowest priority away; clockwise R.",
            "diagramFlow": [
              "Anti (180°)",
              "Gauche (60°)",
              "Eclipsed (0°)"
            ]
          },
          {
            "title": "Reaction types and medicinal chemistry concepts",
            "summary": "Substitution replaces a group; addition joins across unsaturation; elimination forms unsaturation; oxidation/reduction change oxidation level.",
            "summaryHi": "Substitution replace, addition add, elimination remove aur double bond, redox oxidation level change.",
            "english": "Organic reactions are classified by bond changes. Substitution replaces one group; addition reduces a multiple bond by adding groups; elimination removes groups and creates unsaturation; oxidation increases oxidation level and reduction decreases it. Cyclization forms a ring. SN1 involves a carbocation intermediate in the simple model, whereas SN2 is concerted with backside attack and stereochemical inversion.\n\nAspirin is acetylsalicylic acid, an ester derivative of salicylic acid; paracetamol is an acetylated aminophenol derivative with an amide group. For exam study identify reactant/product functional groups and reaction class; practical preparation of medicines is not covered here.",
            "hinglish": "Reaction ko bond changes se identify karo. Substitution mein group replace, addition multiple bond par add, elimination se unsaturation, redox oxidation state change. Cyclization ring banata hai. SN1 model mein carbocation, SN2 concerted aur inversion.\n\nAspirin acetylsalicylic acid hai jisme ester aur carboxylic acid groups. Paracetamol mein phenol aur amide. Exam mein functional groups aur reaction class samjho; practical medicine preparation nahi.",
            "examples": [
              {
                "question": "Classify a reaction that changes an alcohol into a carbonyl compound, and identify aspirin’s key functional groups.",
                "solution": "Alcohol to carbonyl increases oxidation level (oxidation). Aspirin has a carboxylic acid and an ester group on an aromatic ring.",
                "solutionHi": "Alcohol se carbonyl oxidation hai. Aspirin aromatic ring par carboxylic acid aur ester groups rakhta hai.",
                "source": "Related topic • Chemistry May 2019, 3006 Q5; original conceptual practice"
              }
            ],
            "mnemonic": "Replace / add / remove / electron balance: identify the bond change."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Intermolecular Forces, Water and Corrosion",
        "chapters": [
          {
            "title": "Intermolecular interactions and real gases",
            "summary": "Hydrogen bonding and dipole forces affect properties. Real gases depart from ideal behavior at high pressure/low temperature.",
            "summaryHi": "Intermolecular forces boiling point etc. change. High pressure/low temperature par real gas ideal se differ.",
            "english": "Ion–ion, ion–dipole, dipole–dipole, hydrogen bonding and London dispersion interactions influence solubility and phase changes. Dispersion occurs in all atoms/molecules and grows with polarizability. Hydrogen bonding often involves H bonded to N, O or F interacting with an acceptor.\n\nIdeal gas assumes negligible molecular volume and interactions. Van der Waals equation corrects attractions by a and excluded volume by b. For one mole at critical point, first and second derivatives of p with respect to V vanish, giving V_c=3b, p_c=a/(27b²), T_c=8a/(27Rb). It is approximate and does not fully describe real fluids.",
            "hinglish": "Ionic, ion-dipole, dipole-dipole, H bonding aur dispersion se properties change. Dispersion sab mein hota hai. H bonding commonly N/O/F se linked H aur acceptor ke beech.\n\nIdeal gas molecules ka volume aur attraction ignore karta hai. Van der Waals mein a attraction correction, b excluded volume. Critical point par p–V curve ka slope aur second derivative zero, Vc=3b etc. Model approximate hai.",
            "examples": [
              {
                "question": "Why do real gases approach ideal behavior at low pressure and high temperature?",
                "solution": "At low pressure molecules are far apart so their own volume and interactions are relatively small. At high temperature thermal energy dominates attractions. Hence pV_m≈RT.",
                "solutionHi": "Low pressure mein molecules door, size/attraction ka effect kam. High T mein kinetic energy attractions se dominate. Isliye ideal approximation good.",
                "source": "Related PYQ topic • Chemistry May 2019, 3006 Q1(d), Q6(b)"
              }
            ],
            "formula": "(p+a/V_m^2)(V_m-b)=RT,\\quad V_c=3b,\\quad p_c=a/(27b^2),\\quad T_c=8a/(27Rb)",
            "mnemonic": "a attracts; b blocks volume."
          },
          {
            "title": "Water hardness, treatment and corrosion",
            "summary": "Hardness is mainly Ca²⁺/Mg²⁺; EDTA binds metal ions. Corrosion is material degradation, often electrochemical.",
            "summaryHi": "Hardness Ca/Mg se; EDTA ions complex karta hai. Corrosion material degradation, often electrochemical.",
            "english": "Temporary hardness arises mainly from Ca/Mg bicarbonates and can be reduced by boiling; permanent hardness arises mainly from other salts. Report as mg/L CaCO₃ equivalent. EDTA forms 1:1 complexes with Ca/Mg; indicator endpoint signals completion under controlled lab conditions. Lime-soda precipitates hardness species, zeolite exchanges Na⁺ for hardness ions, demineralization uses cation and anion exchange.\n\nDry corrosion involves direct chemical attack, often oxidation. Wet corrosion involves electrochemical anodic metal oxidation and cathodic reduction in electrolyte. Galvanic corrosion couples dissimilar metals; pitting is localized attack. Protection uses coatings, compatible materials, corrosion-resistant alloys and engineered cathodic protection.",
            "hinglish": "Temporary hardness bicarbonates se, permanent other salts. Hardness CaCO₃ equivalent mg/L mein. EDTA Ca/Mg ke saath 1:1 complex, indicator endpoint. Lime-soda precipitation, zeolite sodium ions exchange, demineralization cations/anions remove.\n\nDry corrosion direct chemical reaction; wet mein anodic oxidation aur cathodic reduction. Dissimilar metals couple to galvanic; localized holes pitting. Coating, alloy selection aur engineered protection corrosion reduce karte hain.",
            "examples": [
              {
                "question": "A 50 mL water sample requires 10 mL of 0.01 M EDTA. Calculate total hardness as CaCO₃.",
                "solution": "EDTA moles=0.01×0.010=0.0001 mol. Equivalent CaCO₃ mass≈10.009 mg. Divide by 0.050 L: ≈200.2 mg/L (about 200 mg/L).",
                "solutionHi": "EDTA moles 0.0001. CaCO₃ equivalent ≈10 mg; sample 0.05 L, hardness ≈200 mg/L.",
                "source": "Related PYQ topic • Chemistry May 2019, 3006 Q6(a); original numerical example"
              }
            ],
            "formula": "\\text{Hardness (mg/L as CaCO}_3)=\\frac{M_{EDTA}V_{EDTA}(\\mathrm L)\\times100090}{V_{sample}(\\mathrm L)}",
            "mnemonic": "EDTA 1:1; report in CaCO₃ equivalents.",
            "diagramFlow": [
              "Hard water",
              "Ion exchange / removal",
              "Softer water"
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Spectroscopic Techniques",
        "chapters": [
          {
            "title": "UV–Visible, IR and molecular vibrations",
            "summary": "UV–Vis probes electronic transitions; IR probes vibrations that change dipole moment.",
            "summaryHi": "UV–Vis electronic transition; IR dipole-changing molecular vibration.",
            "english": "Spectroscopy studies interaction of radiation with matter. UV–Vis absorption excites electrons between electronic states; chromophores absorb and auxochromes may alter absorption. Bathochromic shift is toward longer wavelength; hypsochromic toward shorter wavelength. Beer–Lambert A=εlc for ideal dilute absorbing systems.\n\nIR absorption occurs when a vibration changes dipole moment. Stretching changes bond length; bending changes angle. Functional-group bands and fingerprint region aid identification. A harmonic oscillator model gives wavenumber proportional to √(k/μ); stronger bonds and lighter atoms often give higher wavenumber.",
            "hinglish": "Spectroscopy radiation aur matter interaction se structure identify karti hai. UV–Vis electronic excitation; chromophore absorb karta hai. Bathochromic red/longer λ, hypsochromic blue/shorter. Beer law A=εlc.\n\nIR mein vibration se dipole change hona chahiye. Stretch bond length, bend angle change. Functional group aur fingerprint bands identification mein useful. Stronger bond/lighter reduced mass se generally higher wavenumber.",
            "examples": [
              {
                "question": "If absorbance is 0.60 at 0.02 mol/L with unchanged path length, what is absorbance at 0.01 mol/L?",
                "solution": "Under Beer–Lambert linearity, concentration halves, so absorbance=0.30.",
                "solutionHi": "Concentration half, A bhi half =0.30, jab law valid ho.",
                "source": "Related topic • Chemistry May 2019, 3006 Q8(a); original example"
              }
            ],
            "formula": "A=\\log_{10}(I_0/I)=\\varepsilon lc,\\quad \\tilde\\nu=\\frac{1}{2\\pi c}\\sqrt{k/\\mu}",
            "mnemonic": "UV = electronic; IR = vibration."
          },
          {
            "title": "NMR, MRI and flame photometry",
            "summary": "NMR probes nuclear spin environment; chemical shift in ppm. MRI uses spatially encoded NMR; flame photometry measures atomic emission.",
            "summaryHi": "NMR nuclear spin environment, shift ppm. MRI spatial encoding; flame photometry atomic emission.",
            "english": "Nuclei with suitable spin interact with magnetic field and absorb radiofrequency energy at resonance. Chemical shielding changes resonance frequency; chemical shift δ is relative to reference in ppm, commonly TMS in proton NMR. Greater deshielding generally shifts signal downfield (larger δ). Integration estimates relative proton counts; splitting reveals coupling in simple spectra.\n\nMRI uses magnetic fields, radiofrequency excitation and gradients to obtain spatial information; tissue relaxation contrasts images. Flame photometry measures light emitted by excited atoms, useful for certain metal ions such as sodium and potassium. Calibration relates intensity to concentration. Laboratory and medical equipment require trained supervision.",
            "hinglish": "Suitable nuclear spin magnetic field mein RF absorb karta hai. Electron shielding resonance badalti hai; δ ppm reference ke relative. Deshielded proton usually larger δ. Integration relative H count, splitting nearby coupling.\n\nMRI gradients se position encode karta hai aur relaxation contrast deta hai. Flame photometry excited atoms ki emission intensity se certain metal ions measure karta hai, calibration zaroori. Practical instruments trained supervision mein. ",
            "examples": [
              {
                "question": "A proton signal is 600 Hz above the reference on a 300 MHz instrument. Calculate chemical shift.",
                "solution": "δ=600/(300×10⁶)×10⁶=2 ppm.",
                "solutionHi": "600/300,000,000 ×10⁶ =2 ppm.",
                "source": "Related PYQ topic • Chemistry May 2019, 3006 Q9(a); original values"
              }
            ],
            "formula": "\\delta=\\frac{\\nu_{sample}-\\nu_{ref}}{\\nu_0}\\times10^6\\;\\mathrm{ppm}",
            "mnemonic": "NMR = nuclei; MRI = image; flame = emission."
          }
        ]
      }
    ]
  },
  {
    "id": "wt",
    "title": "Workshop Technology",
    "code": "25ESC-ME-102H",
    "semester": 1,
    "description": "Manufacturing, forming, casting and joining theory • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Manufacturing Processes and Safety",
        "chapters": [
          {
            "title": "Manufacturing classifications",
            "summary": "Manufacturing shapes, removes, joins or adds material. Choose process by material, quantity, precision and cost.",
            "summaryHi": "Manufacturing material shape, remove, join ya add karta hai. Process selection material, quantity, precision aur cost se.",
            "english": "Manufacturing converts raw material into useful products. Primary shaping includes casting and moulding; forming plastically changes shape; machining removes material; joining connects parts; finishing improves surface or properties. Conventional machining uses mechanical tools; nontraditional machining may use electrical, chemical or other energy. Additive manufacturing builds parts layer by layer, useful for complex geometries and prototypes but may require post-processing.\n\nProcess selection balances tolerances, surface finish, material properties, production volume, waste, tooling and environmental impact. Heat treatment changes microstructure/properties without necessarily changing shape. These are conceptual classifications, not machine operating instructions.",
            "hinglish": "Manufacturing raw material ko useful part banata hai. Casting/moulding primary shape, forming shape change, machining material removal, joining connect, finishing surface improve. Nontraditional machining different energy principles use karti hai. Additive layer-by-layer part banata hai.\n\nMaterial, tolerance, quantity, cost, waste aur quality dekhkar process choose hota hai. Heat treatment microstructure change karta hai. Actual machines sirf trained supervision mein.",
            "examples": [
              {
                "question": "Classify manufacturing processes and give one example of each.",
                "solution": "Primary shaping: casting; forming: rolling; removal: turning; joining: welding; finishing: grinding/polishing; additive: 3D printing. Explain the physical mechanism of each in one line.",
                "solutionHi": "Casting shape create, rolling plastic deformation, turning removal, welding joining, polishing finishing, 3D printing layers add. Har category ka principle likho.",
                "source": "Adapted • Workshop May 2025, 3013 Q1(a), OCR draft"
              }
            ],
            "mnemonic": "Shape → form → remove → join → finish.",
            "diagramFlow": [
              "Raw material",
              "Shaping / forming",
              "Machining / joining",
              "Finished product"
            ],
            "meme": "Workshop theory: everything fits perfectly. Engineering drawings: check the tolerance."
          },
          {
            "title": "Plant layout, safety and accident prevention",
            "summary": "Layout arranges resources for efficient safe flow. Hazards require risk assessment and supervision.",
            "summaryHi": "Layout machines/resources ko safe efficient flow ke liye arrange karta hai. Hazards risk assess karo.",
            "english": "Product layout arranges resources in operation sequence, suitable for repetitive production; process layout groups similar functions and supports variety; fixed-position layout keeps large products stationary; cellular layout groups related part families. Good layout minimizes unnecessary travel, bottlenecks and material handling while allowing safe access and maintenance.\n\nAccidents may follow unsafe conditions, inadequate training, equipment faults or organizational failures. Prevention prioritizes elimination/substitution, engineering controls, administrative controls and PPE. In a workshop emergency, alert instructor or emergency services, avoid touching hazardous equipment, and seek trained first aid.",
            "hinglish": "Product layout sequence mein machines, process layout same type machines, fixed-position mein large product ek jagah, cellular similar parts ke groups. Good layout movement aur delays kam karta hai, safe space rakhta hai.\n\nAccidents sirf individual mistake se nahi; faulty equipment/training/system bhi factors. Prevention hierarchy: hazard remove, safer substitute, guards/control, rules/training, PPE. Emergency mein instructor ko alert karo; trained help lo.",
            "examples": [
              {
                "question": "Compare product and process layouts with examples.",
                "solution": "Product layout follows fixed sequence, high output for standardized products, less flexibility. Process layout groups similar work, flexible for custom jobs, but travel and scheduling may be more complex.",
                "solutionHi": "Product layout fixed sequence aur mass production; process layout similar functions group, custom work flexible lekin movement/scheduling complex.",
                "source": "Adapted • Workshop May 2025, 3013 Q2, OCR draft"
              }
            ],
            "mnemonic": "Product = sequence; process = similar function."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Forming, Carpentry and Fitting",
        "chapters": [
          {
            "title": "Hot/cold working and metal forming",
            "summary": "Hot working above recrystallization temperature; cold working below. Rolling compresses, extrusion pushes, drawing pulls.",
            "summaryHi": "Hot working recrystallization se above; cold below. Rolling compress, extrusion push, drawing pull.",
            "english": "Plastic deformation permanently changes shape. Hot working above recrystallization temperature permits recovery/recrystallization, usually lower flow stress and larger deformation but poorer surface/tolerance due to oxidation and thermal effects. Cold working below recrystallization increases strength through work hardening, improves finish/dimensional control but needs higher force and reduces ductility.\n\nRolling compresses material between rolls; extrusion forces material through a die; forging deforms under compressive loads; drawing pulls material through a die; spinning shapes rotating sheet conceptually. Sheet operations include shearing, blanking (cut-out is product), punching/piercing (hole is desired), bending and forming.",
            "hinglish": "Plastic deformation permanent shape change hai. Hot working recrystallization temperature above; force generally kam, large deformation, finish/tolerance comparatively poorer. Cold working below; work hardening se strength badh, ductility kam, finish good.\n\nRolling rolls se compress, extrusion die se push, forging compressive deformation, drawing die se pull. Sheet blanking mein cut-out product, punching mein hole desired. Bending shape angle change.",
            "examples": [
              {
                "question": "Contrast hot and cold working.",
                "solution": "Compare temperature relative to recrystallization, required force, strain hardening, ductility, dimensional accuracy and surface finish. Hot generally allows more deformation; cold provides better finish and higher work-hardened strength.",
                "solutionHi": "Temperature, force, hardness, ductility aur finish ke basis par table banao. Hot large deformation; cold good finish aur work hardening.",
                "source": "Adapted • Workshop May 2025, 3013 Q5, OCR draft"
              }
            ],
            "mnemonic": "Blanking: blank is product; punching: hole is product.",
            "table": [
              [
                "Feature",
                "Hot working",
                "Cold working"
              ],
              [
                "Temperature",
                "Above recrystallization",
                "Below recrystallization"
              ],
              [
                "Work hardening",
                "Typically reduced by recovery",
                "Often increases"
              ],
              [
                "Finish",
                "Usually poorer",
                "Usually better"
              ],
              [
                "Deformation",
                "Often larger",
                "Limited by ductility"
              ]
            ]
          },
          {
            "title": "Carpentry, fitting and measurement",
            "summary": "Carpentry concerns wood; fitting concerns precision assembly and surface adjustment. Measurement checks tolerance.",
            "summaryHi": "Carpentry wood, fitting precision parts. Measurement tolerance verify karta hai.",
            "english": "Timber may be hardwood or softwood (botanical categories, not absolute hardness). Grain, knots, splits, warping and moisture affect strength and dimensional stability. Carpentry processes conceptually include marking, shaping and joining wood; joints include lap, mortise-and-tenon and dovetail. Fitting involves obtaining required dimensions and fit by controlled finishing and assembly; common tools include files, measuring gauges and vices. Glass cutting is a specialized supervised process.\n\nVernier caliper combines main and vernier scales; least count is the difference between one main-scale division and one vernier division in a direct vernier. Correct reading includes main reading, coinciding vernier division × least count, and zero-error correction.",
            "hinglish": "Hardwood/softwood botanical categories hain; actual hardness vary. Grain, knots, cracks, warp aur moisture properties change. Carpentry wood joints/shape; fitting mein part dimensions aur fit check. Tools ka naam aur function samjho, practical supervised.\n\nVernier main scale aur vernier scale combine karta hai. Least count difference MSD−VSD; reading MSR+coinciding division×LC; zero error subtract karo.",
            "examples": [
              {
                "question": "A direct vernier has 10 divisions equal to 9 mm; main reading 12 mm and coinciding division 4. Find reading, assuming zero error.",
                "solution": "1 MSD=1 mm, 1 VSD=0.9 mm, LC=0.1 mm. Reading=12+4×0.1=12.4 mm.",
                "solutionHi": "LC=1−0.9=0.1 mm; reading 12+0.4=12.4 mm.",
                "source": "Related PYQ topic • Workshop May 2025, 3013 Q4; original values"
              }
            ],
            "formula": "LC=1\\,MSD-1\\,VSD,\\quad R=MSR+n\\cdot LC-e_0",
            "mnemonic": "MSR + coincidence × LC − zero error."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Casting and Machine Tools",
        "chapters": [
          {
            "title": "Casting, patterns and moulding sand",
            "summary": "Casting solidifies material in a mould. Pattern allowances compensate shrinkage, machining and withdrawal.",
            "summaryHi": "Casting mould mein material solidify. Pattern allowances shrinkage, machining, withdrawal compensate.",
            "english": "Casting produces shape by solidification within a mould; common sand-casting terminology: pattern (shape model), mould cavity, sprue (vertical feed), runner (distribution), gate (entry), riser (feeds shrinkage). Pattern types include single-piece, split and match-plate. Wood is economical for small volume; metal durable for repeated production; plastics offer dimensional stability. Allowances include shrinkage, machining, draft, distortion and rapping as appropriate.\n\nMoulding sand properties include refractoriness, permeability, strength, flowability and collapsibility. Casting defects include gas porosity, shrinkage cavities, cold shuts and inclusions; engineering design and process control address them. Cupola furnace is traditionally used to melt cast iron. Plastic moulding includes injection and compression principles. This is theory only, not a foundry operating guide.",
            "hinglish": "Casting mein mould cavity shape define karti hai. Pattern model, sprue vertical feed, runner distribute, gate entry, riser shrinkage compensate. Pattern single/split/match plate; wood low cost, metal durable, plastic stable. Shrinkage, machining, draft etc allowances dimension adjust.\n\nSand mein permeability gases escape, refractoriness heat withstand, strength shape hold, collapsibility solidified part release. Defects porosity, shrinkage, cold shut, inclusion. Cupola cast iron melting se related traditional furnace. Plastic injection/compression moulding concept samjho; foundry operation supervised.",
            "examples": [
              {
                "question": "Compare wood and metal patterns and explain moulding sand properties.",
                "solution": "Wood is inexpensive/easy to shape but may wear or warp; metal is durable and accurate for repeated use but higher initial cost. Sand requires heat resistance, gas permeability, adequate strength and collapsibility.",
                "solutionHi": "Wood cheap aur shape easy, wear/warp possible. Metal durable accurate par costly. Sand heat resist, gas pass, shape hold aur collapse kar sake.",
                "source": "Adapted concepts • Workshop May 2025, 3013 Q1(e), Q6, OCR draft"
              }
            ],
            "mnemonic": "Riser feeds shrinkage; runner distributes flow.",
            "diagramFlow": [
              "Pattern",
              "Mould cavity",
              "Solidification",
              "Cast product"
            ]
          },
          {
            "title": "Lathe, shaper, planer and CNC",
            "summary": "Lathe rotates work; shaper reciprocates tool; planer reciprocates work. CNC uses programmed control.",
            "summaryHi": "Lathe work rotate; shaper tool reciprocate; planer work reciprocate. CNC programmed control.",
            "english": "A lathe is conceptually a machine with rotating workpiece and cutting tool; turning creates cylindrical surface, facing flat end, taper turning conical surface, threading helical features. Shaper uses reciprocating cutting tool over generally stationary work with feed; planer moves large workpiece relative to tool. CNC uses programmed coordinates, feedback where provided, and controlled axes for repeatability. Compare manual and CNC by flexibility, setup/programming cost, repeatability and production volume. Actual operation requires qualified training, guarding and supervision.",
            "hinglish": "Lathe mein work rotate karta hai; turning cylinder, facing end flat, taper cone, threading helical shape. Shaper tool aage-peeche, planer workpiece aage-peeche. CNC programmed axes se repeatable manufacturing; setup/programming time aur cost bhi. Machine operation sirf qualified supervision mein.",
            "examples": [
              {
                "question": "Differentiate shaper and planer.",
                "solution": "Shaper reciprocates the cutting tool and suits smaller workpieces; planer reciprocates the work/table and suits larger parts. Both use relative linear cutting motion and feed to create flat surfaces.",
                "solutionHi": "Shaper mein tool reciprocates, small jobs. Planer mein work/table reciprocates, large jobs. Dono relative linear motion se flat surfaces.",
                "source": "Adapted • Workshop May 2025, 3013 Q7, OCR draft"
              }
            ],
            "mnemonic": "Shaper = tool moves; planer = work moves."
          }
        ]
      },
      {
        "id": "u4",
        "title": "Joining and Welding",
        "chapters": [
          {
            "title": "Welding process principles",
            "summary": "Welding joins through heat/pressure; TIG uses nonconsumable tungsten, MIG uses consumable wire. Resistance welding uses electrical heating.",
            "summaryHi": "Welding heat/pressure se joining; TIG nonconsumable tungsten, MIG consumable wire. Resistance welding electrical heat.",
            "english": "Welding can join materials through fusion or solid-state mechanisms. Gas welding uses combustion heat; arc welding uses electrical arc heat; TIG (GTAW) uses a nonconsumable tungsten electrode and shielding gas, MIG (GMAW) a consumable wire electrode with shielding gas. Resistance welding uses localized electrical resistance heating and pressure; spot produces discrete joints, seam produces a series/continuous seam. Heat in idealized resistance heating scales with I²Rt, but real resistance changes over time.\n\nWelding involves fire, radiation, fumes, hot material and electrical hazards; these notes describe principles for exams only, not practical equipment setup or operating parameters.",
            "hinglish": "Welding fusion ya solid-state joining ho sakti hai. Gas welding combustion heat, arc electrical arc. TIG tungsten electrode consume nahi hota, MIG wire consumable. Resistance welding electrical resistance heat aur pressure principle; spot discrete joints, seam continuous/series. Heat ideal model I²Rt; real resistance vary.\n\nPractical welding dangerous heat, UV, fumes aur electrical hazards rakhti hai, trained supervised lab zaroori. Yeh sirf theory hai.",
            "examples": [
              {
                "question": "Explain the heat source of resistance welding and compare TIG and MIG conceptually.",
                "solution": "Resistance heating arises from electrical current through resistance at contacts. TIG uses nonconsumable electrode and generally precise control; MIG uses continuous consumable wire and commonly higher deposition rate. Both require shielding and trained operation.",
                "solutionHi": "Resistance mein I²R heating. TIG tungsten nonconsumable aur precision; MIG consumable wire aur commonly high deposition. Dono trained lab process.",
                "source": "Adapted concepts • Workshop May 2025, 3013 Q8–9, OCR draft"
              }
            ],
            "formula": "Q\\approx I^2Rt",
            "mnemonic": "TIG = tungsten; MIG = metal wire."
          },
          {
            "title": "Weld defects, soldering and brazing",
            "summary": "Porosity, cracks, lack of fusion and inclusions weaken joints. Soldering/brazing use filler without melting base metal.",
            "summaryHi": "Porosity, cracks, lack of fusion joint weak. Soldering/brazing filler melt, base metal nahi.",
            "english": "Defects include porosity (gas voids), cracking, slag inclusions, incomplete fusion/penetration, undercut and distortion. Causes may include contamination, unsuitable thermal conditions, material compatibility and joint design. Quality assurance uses visual and appropriate nondestructive inspection under qualified procedures.\n\nIn soldering and brazing, filler melts while base metal remains solid; soldering generally uses filler liquidus at or below 450°C, brazing above 450°C. Soldering often serves electronics; brazing joins metal assemblies. Welding may melt base materials depending on process. Compare strength, temperature effects and material suitability without treating this as practical operating advice.",
            "hinglish": "Defects: gas holes porosity, cracks, slag inclusion, incomplete fusion, undercut, distortion. Causes contamination, design, thermal conditions etc. Quality inspection qualified person karta hai.\n\nSoldering/brazing mein filler melt, base solid. Soldering filler liquidus ≤450°C, brazing >450°C. Electronics soldering common, metal joints brazing. Welding fusion mein base melt ho sakta hai.",
            "examples": [
              {
                "question": "Distinguish welding, brazing and soldering.",
                "solution": "Fusion welding melts base material locally; some solid-state welding does not. Brazing and soldering melt only filler; their usual dividing temperature is filler liquidus 450°C. Joint design and materials determine strength.",
                "solutionHi": "Fusion welding base locally melt; solid-state welding exception. Brazing/soldering filler melt. 450°C filler liquidus dividing point. Strength material/design par depend.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Filler-only processes: soldering ≤450°C, brazing >450°C."
          }
        ]
      }
    ]
  },
  {
    "id": "uhv",
    "title": "Universal Human Values",
    "code": "25HSMC-UHV-101H",
    "semester": 1,
    "description": "Value education, self, relationships and nature (Units 1–4) • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Value Education and Human Aspirations",
        "chapters": [
          {
            "title": "Self-exploration and value education",
            "summary": "Value education encourages understanding what matters, tested through reflection and experience rather than imposed beliefs.",
            "summaryHi": "Value education mein khud reflect aur experience se verify karo, blindly accept nahi.",
            "english": "In the UHV framework, values guide decisions toward mutually fulfilling living. Value education is intended to be universal, rational, verifiable, comprehensive and conducive to harmony. Self-exploration is a dialogue: consider a proposal, check natural acceptance (reflective sense of what is right), and test through experience. Natural acceptance is distinguished from momentary likes, social conditioning and external pressure. The framework proposes right understanding as the basis for responsible behavior rather than memorizing moral commands.",
            "hinglish": "UHV ke framework mein values decisions ko mutual happiness aur harmony ki taraf guide karte hain. Value education universal, rational, verifiable aur comprehensive honi chahiye. Self-exploration mein proposal ko natural acceptance se check karo aur experience mein verify. Temporary likes aur social conditioning ko natural acceptance mat samjho. Sirf rules memorize nahi, reason aur responsible behavior important.",
            "examples": [
              {
                "question": "Explain the purpose of value education and self-exploration.",
                "solution": "Value education builds right understanding and responsible relationships, actions and resource use. Self-exploration checks proposals through reflection and experience; it develops independent judgment rather than forced agreement.",
                "solutionHi": "Purpose right understanding, responsible relationships aur actions. Self-exploration proposal ko reflect aur experience se verify karti hai, forced agreement nahi.",
                "source": "Adapted concept • UHV Dec 2025, 40014 Q2, OCR draft"
              }
            ],
            "mnemonic": "Reflect → verify → live → review.",
            "diagramFlow": [
              "Proposal",
              "Natural acceptance",
              "Experiential validation",
              "Understanding"
            ]
          },
          {
            "title": "Happiness, prosperity and priorities",
            "summary": "Happiness is harmony in the UHV framework; prosperity is a sense of adequate physical facilities.",
            "summaryHi": "UHV mein happiness harmony hai, prosperity adequate physical facilities ka sense.",
            "english": "UHV distinguishes continuous happiness from short-lived sensory pleasure and prosperity from accumulation. It proposes three priorities: right understanding, relationships and physical facilities, with physical needs assessed realistically. Prosperity involves understanding how much is required and having adequate resources; material possessions alone do not guarantee good relationships or well-being. A balanced approach recognizes material needs, meaningful connection and responsible choices.",
            "hinglish": "UHV continuous happiness ko temporary pleasure se separate karta hai. Prosperity sirf endless paisa collect nahi, needs ko samajhna aur sufficient resources hona. Framework priorities right understanding, relationships aur physical facilities batata hai. Material resources useful hain par trust aur respect automatically nahi aate.",
            "examples": [
              {
                "question": "Illustrate happiness and prosperity through a student’s daily life.",
                "solution": "A student has adequate books, meals and a place to study (physical facilities), and cultivates understanding, friendship and balanced study habits (harmony). Buying more devices alone does not settle conflicts or improve understanding.",
                "solutionHi": "Books, meals aur study space adequate facilities hain; friends ke saath trust, learning aur balance harmony ko support karte hain. Extra gadgets alone sab problems solve nahi karte.",
                "source": "Related PYQ topic • UHV Dec 2025, 40014 Q3"
              }
            ],
            "mnemonic": "Adequate resources ≠ unlimited accumulation.",
            "meme": "New stationery: productivity +100? Actual revision: please open the book."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Harmony in the Human Being",
        "chapters": [
          {
            "title": "Self and body",
            "summary": "UHV distinguishes the experiencing/deciding self from the physical body as a means of action.",
            "summaryHi": "UHV self (soch/decision/experience) aur physical body ko distinguish karta hai.",
            "english": "In this course framework, the human being is described as coexistence of self (I) and body. The self is associated with desire, thought, expectation and understanding; the body with physiological activities and physical needs. The body enables action and communication. The model distinguishes qualitative needs such as respect from quantifiable physical needs such as food and rest. This is a philosophical teaching framework, not a replacement for scientific or medical accounts of mind and body.",
            "hinglish": "UHV mein human being self aur body ka coexistence hai. Self desire, thought, expectation aur understanding se related; body physiological functions aur physical needs se. Body actions express karne ka means hai. Respect qualitative need, food/rest physical needs. Yeh philosophical framework hai, medical science ka replacement nahi.",
            "examples": [
              {
                "question": "Explain the idea that the body is an instrument of the self.",
                "solution": "In UHV, the self forms intentions and decisions, while the body performs physical actions. Example: deciding to write a helpful explanation involves intention; hands and speech implement it. Both deserve care and are interdependent in lived experience.",
                "solutionHi": "Self intention/decision banata hai, body physical action karti hai. Help karne ka decision self se, likhna/bolna body se. Dono ki care important.",
                "source": "Adapted concept • UHV Dec 2025, 40014 Q4, OCR draft"
              }
            ],
            "mnemonic": "Intention → decision → physical action."
          },
          {
            "title": "Self-regulation and health",
            "summary": "Self-regulation means responsible care of the body; health is supported by sustainable habits and appropriate care.",
            "summaryHi": "Self-regulation body ki responsible care; health balanced sustainable habits aur appropriate care se support.",
            "english": "In UHV, self-regulation (sanyam) refers to responsibility for nurturing, protecting and appropriately using the body. The course connects this to health (swasthya) and balanced routine. A sustainable routine includes adequate rest, sufficient nourishment, movement suited to ability, cleanliness and seeking help when unwell. Self-regulation is not rigid deprivation or a demand for perfect health; circumstances and medical conditions also influence health. Harmony includes respecting personal limits and other people’s needs.",
            "hinglish": "Sanyam ka meaning body ko nurture, protect aur responsibly use karna. Swasthya health aur functioning se linked hai. Adequate sleep, enough food, suitable movement, hygiene aur illness par help lena sustainable care hai. Sanyam extreme restriction nahi. Health par circumstances aur medical conditions ka bhi effect hota hai. Limits ko respect karo.",
            "examples": [
              {
                "question": "Explain how a value-based routine may support health and learning.",
                "solution": "Plan study and rest, eat adequately, communicate if overloaded, and seek appropriate help if needed. This supports attention and relationships without assuming that habits alone control health.",
                "solutionHi": "Study aur rest plan karo, enough food aur help when needed. Isse focus aur relationships support, lekin health sirf routine se decide nahi hoti.",
                "source": "Related PYQ topic • UHV Dec 2025, 40014 Q5"
              }
            ],
            "mnemonic": "Nurture, protect, use responsibly."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Harmony in Family and Society",
        "chapters": [
          {
            "title": "Trust, respect and relationship values",
            "summary": "Trust concerns intention; respect means right evaluation, not comparison or status. Justice involves recognition, fulfillment and evaluation of relationships.",
            "summaryHi": "Trust intention se; respect right evaluation hai, status comparison nahi. Justice relationship recognize, fulfill, evaluate.",
            "english": "UHV presents trust (vishwas) as assurance of the other’s intention for mutual happiness, distinguished from competence; trust does not require ignoring evidence or unsafe behavior. Respect (samman) is right evaluation of a person rather than discrimination by body, wealth or beliefs. Other relationship values include affection, care, guidance, reverence, glory, gratitude and love in the framework. Justice involves recognizing relationships, fulfilling values and evaluating whether mutual happiness is supported.",
            "hinglish": "Trust mein intention aur competence alag samjho: achhi intention ho sakti hai par skill kam. Iska matlab unsafe behaviour ignore nahi. Respect right evaluation hai, body/status/wealth se discrimination nahi. Affection, care, guidance, reverence, glory, gratitude, love relationship values hain. Justice mein relationship pehchano, values fulfill karo, mutual happiness check karo.",
            "examples": [
              {
                "question": "How does lack of respect cause conflict in a project team?",
                "solution": "If members dismiss others by status instead of evaluating ideas fairly, people stop communicating and conflict increases. Respectful listening, shared responsibility, clear feedback and boundaries support cooperation.",
                "solutionHi": "Status ki wajah se idea dismiss karoge to communication aur trust kam. Fair listening, clear feedback, responsibility aur boundaries se teamwork better.",
                "source": "Adapted concept • UHV Dec 2025, 40014 Q6, OCR draft"
              }
            ],
            "mnemonic": "Evaluate the person fairly; evaluate the work specifically."
          },
          {
            "title": "Society and comprehensive human goals",
            "summary": "Society extends mutual fulfillment beyond family; UHV proposes understanding, prosperity, trust/fearlessness and coexistence.",
            "summaryHi": "Society family se wider mutual fulfillment. UHV goals understanding, prosperity, trust/fearlessness aur coexistence.",
            "english": "A family is a basic context of interaction; society connects many families through education, health, production, justice and exchange systems. The UHV framework describes comprehensive human goals: right understanding in individuals, prosperity in families, trust/fearlessness in society and coexistence with nature. Undivided society emphasizes mutual respect without discrimination; universal human order refers to systems extending these principles across scales. Practical implementation requires fair institutions, accountability and inclusive participation.",
            "hinglish": "Family basic interaction unit; society multiple families aur institutions connect karta hai. UHV mein individual understanding, family prosperity, society trust/fearlessness, nature coexistence goals hain. Undivided society discrimination ke bina mutual respect; universal order principles ko larger level tak extend karta hai. Real life mein fair institutions, accountability aur inclusion chahiye.",
            "examples": [
              {
                "question": "How can a college encourage harmony in society?",
                "solution": "Fair access to resources, transparent rules, respectful grievance handling, student cooperation and accessible education can support trust and shared prosperity. Explain how each action serves a human goal.",
                "solutionHi": "Equal access, transparent rules, complaints fair handle, cooperation aur education se trust aur shared prosperity support hoti hai.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Individual → family → society → nature.",
            "diagramFlow": [
              "Individual understanding",
              "Family prosperity",
              "Social trust",
              "Coexistence"
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Harmony in Nature and Existence",
        "chapters": [
          {
            "title": "Four orders and ecological interdependence",
            "summary": "UHV groups nature into material, plant/bio, animal and human orders. They interact through cycles and resource exchange.",
            "summaryHi": "Nature ke four orders material, plant, animal, human. Cycles aur resource exchange se linked.",
            "english": "The course describes material order (soil, water, minerals), plant/bio order (vegetation), animal order and human order. In ecological terms, organisms depend on abiotic resources, food webs, pollination, decomposition and nutrient cycling. Mutual fulfillment refers to interactions supporting the wider system; real ecosystems also include competition and predation. Human decisions can conserve or degrade ecological systems. Sustainable choices include avoiding waste, conserving resources and protecting habitat.",
            "hinglish": "Material order soil/water/minerals, plant order vegetation, animal aur human orders. Food web, pollination, decomposition aur nutrient cycle sab linked. Mutual fulfillment system support ko describe karta hai; ecology mein competition/predation bhi hota hai. Human choices conservation ya damage kar sakti hain. Waste kam, resources conserve aur habitat protect karo.",
            "examples": [
              {
                "question": "Apply interconnectedness to protecting a campus environment.",
                "solution": "Trees support shade, habitat and soil stability; healthy soil supports plants; responsible water use protects shared resources. Waste segregation and habitat protection address effects across multiple orders.",
                "solutionHi": "Trees shade/habitat, soil plants support; water conservation shared resources bachata hai. Waste segregation aur habitat protection multiple orders ko benefit.",
                "source": "Related PYQ topic • UHV Dec 2025, 40014 Q7; unit placement follows theme"
              }
            ],
            "mnemonic": "Material → plant → animal → human; interactions run both ways.",
            "diagramFlow": [
              "Soil and water",
              "Plants",
              "Animals and humans",
              "Decomposition / recycling"
            ]
          },
          {
            "title": "Coexistence and ethical professional conduct",
            "summary": "Coexistence is interdependence in the course framework. Professional ethics connects competence with honesty, safety, justice and sustainability.",
            "summaryHi": "Coexistence interdependence ka framework. Professional ethics skill + honesty + safety + fairness + sustainability.",
            "english": "UHV presents existence as coexistence of interacting units in space, a philosophical perspective on harmony. Ethical conduct is described as consistent behavior based on right understanding rather than short-term advantage. In engineering, concrete duties include truthful reporting, public safety, privacy, accessibility, environmental responsibility and acknowledging uncertainty. Profit is a legitimate constraint but does not override duties to people or environment. Holistic development connects knowledge, competence and responsible action. Professional ethics may be treated as a separate fifth module in some UHV schemes; included here only as related extension.",
            "hinglish": "UHV coexistence ko space mein interacting units ke philosophical perspective se samjhata hai. Ethics short-term advantage ke bajay consistent responsible behaviour. Engineering mein truthful reporting, safety, privacy, accessibility, environment aur limitations disclose karna. Profit important ho sakta hai par people/environment duties override nahi. Holistic development knowledge+skill+responsibility. Kuch schemes mein ethics separate module hai, yahan related extension.",
            "examples": [
              {
                "question": "Compare profit-only decisions with value-based management in an engineering company.",
                "solution": "Profit-only optimization can neglect external harms. Value-based management considers financial viability alongside quality, worker and user safety, truthful communication, environmental impact and long-term trust. Example: disclose a defect and correct it instead of concealing it.",
                "solutionHi": "Profit-only harms ignore kar sakta hai; value-based management viability ke saath safety, quality, truthful communication aur environment dekhta hai. Defect hide nahi, disclose aur correct.",
                "source": "Related PYQ topic • UHV Dec 2025, 40014 Q8–9, OCR draft; ethics extension"
              }
            ],
            "mnemonic": "Can we build it? Should we build it? How can we make it safe?"
          }
        ]
      }
    ]
  },
  {
    "id": "iot",
    "title": "Introduction to Internet of Things",
    "code": "25ESC-IOT-101H",
    "semester": 1,
    "description": "Networking, edge processing, cloud and IoT case studies • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Networking and IoT Sensing",
        "chapters": [
          {
            "title": "Network layers and IoT architecture",
            "summary": "Networks connect devices; layered models separate duties. IoT links sensing, communication, processing and action.",
            "summaryHi": "Networks devices connect; layers duties separate. IoT sensing, communication, processing aur action ko link karta hai.",
            "english": "LAN covers local networks, MAN metropolitan area, WAN wide geographic area. Common topologies include star, mesh, bus and ring. OSI conceptual layers from bottom: physical, data link, network, transport, session, presentation, application. TCP/IP commonly groups link, internet, transport and application. IP addresses enable routing, TCP offers ordered reliable byte streams, UDP datagrams do not guarantee delivery.\n\nIoT evolved through embedded systems, wireless communication, inexpensive sensors and cloud computing. Architecture commonly has device/perception, network, processing/platform and application layers. Components include sensors, actuators, microcontrollers, gateways, networks and user interfaces. Protocol choices include Wi-Fi, Bluetooth LE and application messaging such as MQTT; security, privacy and power are cross-cutting concerns.",
            "hinglish": "LAN local, MAN city-scale, WAN wide area. Star central point, mesh multiple connections, bus shared link. OSI bottom se physical, data link, network, transport, session, presentation, application. TCP/IP compact layers. IP routing, TCP reliable ordered stream, UDP datagrams delivery guarantee nahi.\n\nIoT embedded devices, wireless, sensors aur cloud se evolve hua. Device sensor data, gateway/network transfer, platform process, app result. Wi-Fi/BLE connectivity aur MQTT messaging examples. Har layer mein security, privacy aur power important.",
            "examples": [
              {
                "question": "Compare OSI and TCP/IP models; explain an IoT weather-monitoring architecture.",
                "solution": "OSI separates seven conceptual functions; TCP/IP commonly uses four layers. A temperature sensor reports readings to device controller; gateway/network carries data to platform; dashboard displays trends. Local or platform logic can trigger a notification; secure access and device identity matter.",
                "solutionHi": "OSI 7 layers, TCP/IP commonly 4. Temperature sensor→controller→network/gateway→platform→dashboard. Rule se notification. Identity, authentication aur privacy bhi important.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Please Do Not Throw Sausage Pizza Away (OSI bottom-up).",
            "diagramFlow": [
              "Sensor / device",
              "Gateway / network",
              "Processing platform",
              "Application"
            ],
            "meme": "IoT sensor: I sent the data. Wi-Fi: I have other plans."
          },
          {
            "title": "Sensors, deviations and actuators",
            "summary": "Sensors convert physical quantities into signals; actuators convert commands into physical action.",
            "summaryHi": "Sensor physical quantity ko signal banata hai; actuator command ko physical action.",
            "english": "Sensor characteristics include range, sensitivity (output change/input change), resolution, accuracy (closeness to reference), precision (repeatability), response time and drift. Deviations include bias, hysteresis, nonlinearity and noise. Analog sensors produce continuous signals; digital sensors provide discrete representations. Selection depends on environment, range, accuracy, power, sampling rate, calibration, cost and interface.\n\nActuators convert control signals into motion, light, sound or other action; examples include motors, valves and indicators. Characteristics include response time, force/torque, precision, range and power. Closed-loop control uses feedback to compare measured state against target.",
            "hinglish": "Sensor range min-max, sensitivity input change par output, resolution smallest distinguishable step, accuracy true value ke paas, precision repeatability. Bias fixed offset, drift time se change, hysteresis history dependence, noise random fluctuation. Selection environment, accuracy, power aur calibration se.\n\nActuator signal ko action, jaise motor/valve/indicator. Response time, range, force, precision aur power compare. Closed loop sensor feedback se target aur current state compare karta hai.",
            "examples": [
              {
                "question": "A sensor reads 22.2°C repeatedly when reference is 20°C. Is it accurate and precise?",
                "solution": "Repeated readings close together imply high precision in this example; a +2.2°C bias implies poor accuracy relative to reference. Calibration can characterize systematic offset.",
                "solutionHi": "Readings repeat ho rahi hain to precision high, actual 20 se 2.2°C bias hai to accuracy poor. Calibration systematic error identify kar sakti hai.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "S=\\Delta y/\\Delta x,\\quad e=x_{target}-x_{measured}",
            "mnemonic": "Sensor senses; actuator acts.",
            "diagramFlow": [
              "Physical quantity",
              "Sensor",
              "Controller",
              "Actuator",
              "Feedback"
            ]
          }
        ]
      },
      {
        "id": "u2",
        "title": "IoT Processing and Device Design",
        "chapters": [
          {
            "title": "Data formats and edge/fog/cloud processing",
            "summary": "Raw data needs validation and processing. Edge reduces latency, cloud supports centralized scale, fog lies between.",
            "summaryHi": "Raw data validate/process karo. Edge latency kam, cloud scale, fog intermediate layer.",
            "english": "IoT data may be scalar readings, events, time series or media. JSON is human-readable structured data; CSV suits tables, compact binary formats save bandwidth. Include units, timestamps, device identifiers and quality flags. Filtering removes noise or invalid values; aggregation reduces volume; analytics derives decisions.\n\nEdge processing occurs near source; fog distributes computing in intermediate nodes/gateways; cloud uses remote scalable resources. Compare latency, connectivity, bandwidth, privacy, energy and computational capacity. For time-sensitive decisions keep appropriate local functionality; cloud can store long-term trends. Offline buffering avoids losing data when links fail.",
            "hinglish": "IoT data reading/event/time series/media ho sakta hai. JSON key-value readable, CSV table, binary compact. Timestamp, unit, device ID aur quality flag rakho. Filter noise, aggregate volume reduce, analytics insights.\n\nEdge source ke paas fast, fog gateway/intermediate distributed compute, cloud remote scale. Latency, bandwidth, connectivity, privacy aur power trade-offs. Time-sensitive logic local ho sakta hai, cloud long-term analytics; offline buffering useful.",
            "examples": [
              {
                "question": "A farm sensor sends 200-byte readings once per second. Estimate uncompressed daily data and explain aggregation.",
                "solution": "86,400 readings×200=17,280,000 bytes≈17.28 MB/day decimal, excluding overhead. If averages are sufficient, sending one aggregate per minute reduces record count 60-fold; preserve critical exceptions and metadata.",
                "solutionHi": "86,400×200=17.28 MB/day overhead ke bina. Minute average bhejo to records 60 times kam, lekin important unusual readings retain karo.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Edge now; cloud history.",
            "diagramFlow": [
              "Device / edge",
              "Gateway / fog",
              "Cloud storage",
              "Analytics"
            ]
          },
          {
            "title": "Device design and processing offload",
            "summary": "Choose hardware/software for requirements. Offload only when communication costs and constraints justify it.",
            "summaryHi": "Requirements ke hisaab se hardware/software. Offload tab jab network cost ke baad benefit ho.",
            "english": "Device selection begins with sensing range, computing load, memory, energy budget, connectivity and environmental requirements. Microcontrollers suit constrained sensing/control; more capable processors suit heavier computation. Software must handle sampling, validation, communication, errors and secure updates. Choose protocols by range, bandwidth, energy, interoperability and reliability.\n\nOffloading moves processing from device to another node. Total offload time includes upload, remote execution and result return; compare with local execution and energy costs. Sensitive data may need local processing or minimization. Design for connection loss, authentication, least privilege and maintenance.",
            "hinglish": "Hardware select karte time sensor range, compute, memory, battery, connection aur environment dekho. Microcontroller low-resource tasks, powerful processor heavier tasks. Software sampling, data validation, comms, errors aur secure update handle.\n\nOffloading mein local task remote node par. Upload+remote compute+download time ko local se compare. Network fail ya privacy concern ho to local processing important. Auth, least privilege, maintenance aur offline behavior plan karo.",
            "examples": [
              {
                "question": "Local processing takes 100 ms; offload takes 30 ms upload, 20 ms remote compute and 60 ms return. Is offload faster?",
                "solution": "Total 110 ms, so not faster on latency alone. Offload may still save device energy or enable other capabilities, but evaluate trade-offs.",
                "solutionHi": "30+20+60=110 ms, local 100 ms se slow. Energy ya capacity benefits ho sakte hain, par latency benefit nahi.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "T_{offload}=T_{up}+T_{remote}+T_{down}",
            "mnemonic": "Offload is not free: network has a cost."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Cloud Computing and Sensor-Cloud",
        "chapters": [
          {
            "title": "Virtualization, cloud service and deployment models",
            "summary": "Virtualization abstracts resources. IaaS offers infrastructure, PaaS platform, SaaS finished software.",
            "summaryHi": "Virtualization resources abstract karti hai. IaaS infrastructure, PaaS platform, SaaS ready software.",
            "english": "Cloud computing offers on-demand shared configurable resources, elasticity, network access and measured service. Virtualization separates logical computing resources from physical hardware; hypervisors manage VMs, with type 1 on hardware and type 2 hosted on an OS. VMs have guest OS; containers share host kernel with isolation. Benefits include consolidation and flexible allocation; overhead, isolation and administration require care.\n\nIaaS user manages OS/apps, provider infrastructure; PaaS manages runtime/platform while user deploys code; SaaS provides application. Public cloud offered broadly, private dedicated to one organization, community shared among organizations with common concerns, hybrid integrates distinct clouds. Shared responsibility varies by service and provider.",
            "hinglish": "Cloud on-demand shared resources, elasticity, network access aur metered service. Virtualization physical machine se logical VM separate; hypervisor type1 hardware par, type2 host OS par. VM guest OS, container host kernel share. Consolidation/flexibility benefit, overhead/isolation consider.\n\nIaaS mein OS aur app user manage; PaaS runtime provider manage aur code user; SaaS ready app. Public broad users, private single organization, community shared needs, hybrid clouds integrate. Security responsibility service ke according.",
            "examples": [
              {
                "question": "A student wants to deploy a web app without managing a VM OS. Which model fits? Compare with IaaS and SaaS.",
                "solution": "PaaS fits managed runtime and application deployment. IaaS offers greater OS control but maintenance overhead. SaaS is a finished application, not typically a general-purpose custom app runtime.",
                "solutionHi": "PaaS mein runtime managed aur code deploy. IaaS mein VM/OS control par maintenance. SaaS ready app use karte hain.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "IaaS rent resources; PaaS deploy code; SaaS use software.",
            "diagramFlow": [
              "Physical infrastructure",
              "Virtualization",
              "Cloud services",
              "Applications"
            ],
            "table": [
              [
                "Model",
                "Provider manages",
                "User manages"
              ],
              [
                "IaaS",
                "Physical infrastructure, virtualization",
                "OS, runtime, application, data"
              ],
              [
                "PaaS",
                "Infrastructure, OS, runtime",
                "Application and data"
              ],
              [
                "SaaS",
                "Application and underlying stack",
                "Use, access settings, own data policies"
              ]
            ]
          },
          {
            "title": "SLA, cloud implementation and Sensors-as-a-Service",
            "summary": "SLA defines measurable service commitments. Sensor-cloud abstracts physical sensor resources through shared access.",
            "summaryHi": "SLA measurable commitments define karta hai. Sensor-cloud physical sensors ko shared service banata hai.",
            "english": "An SLA states service scope, availability target, response/support commitments, measurement rules, exclusions and remedies. An SLO is a target; SLI is the measured indicator. Availability over a defined interval = uptime/eligible time; exclusions affect calculation. Cloud implementation starts with workload and data requirements, architecture, identity/access, storage/network, deployment, monitoring, backups and cost controls.\n\nSensor-cloud virtualizes access to sensor data/resources so authorized consumers can discover and subscribe without owning every physical sensor. Sensors-as-a-Service exposes sensor capabilities or readings via APIs; benefits reuse/scalability, challenges latency, accuracy, ownership, privacy and availability.",
            "hinglish": "SLA agreement mein scope, uptime target, support, measurement, exclusions aur remedy. SLI actual metric, SLO target. Availability uptime/eligible time. Cloud implementation requirements→architecture→identity/storage/network→deploy→monitor→backup/cost.\n\nSensor-cloud virtual sensor/data access provide karta hai. Sensors-as-a-Service API/subscription se authorized consumers readings lete hain. Reuse/scalability benefit; data quality, latency, privacy aur availability challenges.",
            "examples": [
              {
                "question": "For a 30-day month with a 99.9% availability target and no exclusions, what downtime is permitted?",
                "solution": "30×24×60=43,200 min; 0.1%=43.2 min allowable downtime under this simple definition. Actual SLA may use different measurement periods and exclusions.",
                "solutionHi": "30 days=43,200 min. 0.1% downtime=43.2 min. Real SLA measurement/exclusions check karo.",
                "source": "Original exam-style practice"
              }
            ],
            "formula": "A=\\frac{T_{up}}{T_{eligible}}\\times100\\%",
            "mnemonic": "SLI measures, SLO targets, SLA commits.",
            "diagramFlow": [
              "Physical sensors",
              "Virtual sensor layer",
              "Access API",
              "Authorized consumers"
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "IoT Applications and Analytics",
        "chapters": [
          {
            "title": "Agriculture and vehicular IoT",
            "summary": "Agricultural IoT monitors soil/weather and supports decisions; vehicular IoT connects telemetry and services.",
            "summaryHi": "Agriculture mein soil/weather monitoring; vehicular IoT mein telemetry aur connected services.",
            "english": "Smart agriculture uses soil moisture, temperature and weather readings for decisions on irrigation and crop conditions. A case study should explain sensing, communications, data processing, decision, expected benefit and limitations. For example, soil moisture trends and forecast can guide a supervised irrigation decision; calibration and connectivity affect reliability.\n\nVehicular IoT uses vehicle telemetry, location (with consent), diagnostics and network communication. Applications include fleet maintenance, route awareness and traffic analysis. Safety-critical functions require validated systems, local fallback and rigorous testing; a student prototype should focus on noncritical simulated data and privacy.",
            "hinglish": "Smart agriculture soil moisture, temperature aur weather data se irrigation/crop decisions support. Case study mein sensor→communication→processing→decision→benefit/limitations. Calibration aur network reliability important.\n\nVehicular IoT telemetry, consent-based location, diagnostics aur network. Fleet maintenance, traffic analysis examples. Safety-critical tasks validated systems chahte hain; student project simulation/noncritical data tak rakho.",
            "examples": [
              {
                "question": "Design a conceptual smart-farm monitoring dashboard.",
                "solution": "Collect timestamped moisture and weather readings; validate ranges, plot trends, flag sustained low moisture, allow supervised decisions, log outcomes. Benefits: resource awareness; limitations: sensor placement, calibration, connectivity, local crop needs.",
                "solutionHi": "Timestamped readings lo, ranges validate, trend graph aur low moisture alert. Decision supervised. Benefit water awareness; limitations sensor placement/calibration/network aur crop requirements.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "Case study: sense → send → process → decide → evaluate.",
            "diagramFlow": [
              "Soil / weather sensing",
              "Data gateway",
              "Dashboard and alerts",
              "Human decision"
            ]
          },
          {
            "title": "Healthcare IoT and analytics",
            "summary": "Healthcare IoT supports monitoring, not automatic diagnosis. Analytics turns measurements into descriptions, trends and alerts.",
            "summaryHi": "Healthcare IoT monitoring support, diagnosis replace nahi. Analytics readings se trends/alerts.",
            "english": "Remote patient monitoring can collect authorized wearable/device measurements and transmit to clinicians. Example architecture: sensor, local controller, secure gateway, storage, clinician dashboard. AmbuSens-type academic case studies illustrate remote monitoring; avoid claims about a specific implementation without its paper. Privacy requires consent, access control, encryption, minimal retention and reliability; alerts need human review and clinical validation.\n\nIoT analytics may be descriptive (what happened), diagnostic (possible reasons), predictive (what may happen) and prescriptive (suggested action). Clean missing/invalid values, align timestamps, aggregate and validate models. False positives/negatives matter; evaluate usefulness and fairness.",
            "hinglish": "Remote monitoring authorized wearable readings clinician tak bhej sakta hai. Sensor→controller→secure gateway→storage→clinician dashboard. AmbuSens-type case remote monitoring illustrate karta hai; exact implementation ke liye original paper check. Consent, access control, encryption, minimum retention aur reliability zaroori. Alert diagnosis nahi, human review.\n\nAnalytics descriptive kya hua, diagnostic possible why, predictive future estimate, prescriptive suggested action. Data clean, time align, aggregate, model validate aur false alerts consider.",
            "examples": [
              {
                "question": "Explain a healthcare IoT monitoring case and distinguish descriptive from predictive analytics.",
                "solution": "Authorized readings are collected and displayed to a care team. Descriptive analytics summarizes past trends; predictive estimates future risk from validated models, with uncertainty. Neither replaces clinical judgment; consent, privacy and reliability are essential.",
                "solutionHi": "Authorized readings care team dashboard par. Descriptive past trend, predictive validated model se future estimate with uncertainty. Clinical judgment replace nahi; consent/privacy important.",
                "source": "Original exam-style practice"
              }
            ],
            "mnemonic": "What happened? Why? What next? What action?",
            "diagramFlow": [
              "Wearable sensor",
              "Secure gateway",
              "Authorized data service",
              "Clinician review"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "english",
    "title": "English",
    "code": "25HSMC-ENG-101H",
    "semester": 1,
    "description": "Grammar, vocabulary, phonetics and academic communication • MDU H-Scheme, first year (semester allocation varies by branch).",
    "units": [
      {
        "id": "u1",
        "title": "Writing Skills and Common Errors",
        "chapters": [
          {
            "title": "Agreement, prepositions and common errors",
            "summary": "Subject determines verb agreement; pronouns need clear antecedents; prepositions follow usage patterns.",
            "summaryHi": "Subject ke number se verb match; pronoun ka antecedent clear; preposition usage practice.",
            "english": "A singular third-person subject normally takes -s in simple present: she writes; plural they write. Intervening phrases do not change the grammatical subject: the list of books is ready. Each/every often takes singular agreement. In formal writing, neither of the options is available; notional agreement may vary by dialect and context. Pronouns must clearly refer to an antecedent; singular they is accepted for unknown or nonbinary referents.\n\nPreposition patterns are lexical: depend on, interested in, responsible for, good at, listen to. Avoid mixing completed past time with present perfect: I saw him yesterday, not I have seen him yesterday. Use clear articles and parallel lists.",
            "hinglish": "Simple present mein he/she/it + verb-s, plural mein base verb. Beech ka phrase subject change nahi: list of books is. Each/every often singular. Formal writing mein neither of the options is. Pronoun ka reference clear; singular they acceptable hai.\n\nDepend on, interested in, responsible for, good at jaise patterns learn. Yesterday ke saath completed simple past: I saw him yesterday. Articles aur parallel lists bhi check.",
            "examples": [
              {
                "question": "Correct: “The list of books are ready”; “I have seen him yesterday”; “She is interested on coding.”",
                "solution": "The list of books is ready (list is singular). I saw him yesterday (completed past time). She is interested in coding (correct preposition).",
                "solutionHi": "List singular, is. Yesterday ke saath saw. Interested ke saath in.",
                "source": "Related PYQ topic • English Dec 2024, 3014 Q2(b); mixed original examples"
              }
            ],
            "mnemonic": "Find the real subject, not the nearest noun.",
            "meme": "English grammar: one subject, one agreement. My sentence: six distractions."
          },
          {
            "title": "Verb patterns and sentence structure",
            "summary": "V, SV, SVO, SVOO, SVC, SVOC, SVOA express different grammatical roles.",
            "summaryHi": "V, SV, SVO, SVOO, SVC, SVOC, SVOA mein sentence ke roles alag.",
            "english": "V: “Stop!” (imperative, understood you). SV: “Birds fly.” SVO: “Raj reads notes.” SVOO: “She gave me a book” (indirect + direct object). SVC: “The class is quiet” (subject complement). SVOC: “They elected her captain” (object complement). SVOA: “She put the book on the desk” (obligatory adverbial location). An object receives the verb relation; a complement describes/identifies a subject or object; an adverbial indicates circumstances. Avoid fragments and run-on sentences by checking finite verbs and punctuation.",
            "hinglish": "V imperative: Stop! (you understood). SV Birds fly. SVO Raj reads notes. SVOO She gave me a book (me indirect, book direct). SVC class is quiet (quiet subject describe). SVOC They elected her captain (captain object describe). SVOA She put the book on the desk (location necessary). Object, complement aur adverbial ka role identify karo. Fragment aur run-on ke liye verb/punctuation check.",
            "examples": [
              {
                "question": "Identify patterns: “The solution seems correct”; “They named him leader”; “She sent me an email.”",
                "solution": "The solution seems correct = SVC. They named him leader = SVOC. She sent me an email = SVOO. Identify complements and indirect/direct objects to justify.",
                "solutionHi": "Pehla SVC (correct subject complement). Doosra SVOC (leader object complement). Teesra SVOO (me indirect, email direct).",
                "source": "Related PYQ topic • English Dec 2024, 3014 Q2(a); original examples"
              }
            ],
            "mnemonic": "C describes; O receives; A adds circumstance."
          }
        ]
      },
      {
        "id": "u2",
        "title": "Vocabulary and Grammatical Cohesion",
        "chapters": [
          {
            "title": "Word formation, idioms and one-word substitutions",
            "summary": "Prefixes/suffixes change words; idioms have nonliteral meaning; precise vocabulary improves clarity.",
            "summaryHi": "Prefix/suffix word meaning change; idiom literal nahi. Precise words clarity improve.",
            "english": "A prefix comes before a root (re-write, anti-social); suffix after (teach-er, use-ful). One-word substitutions compress descriptions: autobiography (life written by oneself), bilingual (using two languages), dehydration (lack of adequate body water), workshop (place for practical work/repair). Idioms convey established nonliteral meanings: get out of hand = become uncontrollable; a piece of cake = very easy; cost an arm and a leg = very expensive; gut feeling = intuition.\n\nDistinguish lose (misplace/fail to keep) from loose (not tight), affect (usually verb) from effect (usually noun), late from lately (recently). Use each in meaningful sentence rather than memorizing isolated definitions.",
            "hinglish": "Prefix root se pehle (rewrite), suffix baad (teacher). One-word substitutions lengthy meaning ko short karte: autobiography khud ki life story, bilingual two languages, dehydration adequate body water ki kami. Idiom exact literal meaning nahi: get out of hand control se bahar, piece of cake easy, cost an arm and a leg expensive, gut feeling intuition.\n\nLose=khona, loose=dheela, affect usually verb, effect usually noun, late vs lately recently. Sentence bana kar use practice.",
            "examples": [
              {
                "question": "Use “lose/loose” and “get out of hand” in sentences.",
                "solution": "Do not lose your notes. This cable is loose. The discussion got out of hand when nobody followed the meeting rules. Each sentence makes meaning evident.",
                "solutionHi": "Notes kho mat dena = lose. Cable dheela = loose. Discussion control se bahar = got out of hand.",
                "source": "Adapted topic • English Dec 2024, 3014 Q1(c), Q5(a)"
              }
            ],
            "mnemonic": "Lose has one o; loose has two."
          },
          {
            "title": "Tenses, active/passive voice and cohesion",
            "summary": "Tenses locate time and aspect. Passive uses appropriate be + past participle. Cohesion links sentences.",
            "summaryHi": "Tenses time/aspect; passive be + V3; cohesion sentences connect.",
            "english": "Simple present describes habits/facts; present progressive ongoing actions; present perfect past with present relevance; present perfect progressive duration continuing/relevant now. Past forms use analogous distinctions; future often uses will or going to depending on context. Use time markers consistently.\n\nActive: subject performs action. Passive: former object becomes subject, appropriate form of be + past participle; agent optional. “They completed the task” → “The task was completed.” Transitive verbs generally permit passive. Cohesion uses clear pronouns, conjunctions (however, therefore, moreover), repetition of key terms and logical sequencing. Reported speech may shift tense/pronouns/time reference depending on context.",
            "hinglish": "Simple present habit/fact, continuous ongoing, perfect past ka present relevance, perfect continuous duration. Past forms same distinctions past reference par; future will/going to context. Time markers consistent.\n\nActive doer subject; passive object subject banta hai aur correct be + V3. They completed → task was completed. Agent optional. Cohesion mein clear pronoun, however/therefore aur logical order. Reported speech mein context ke according tense/pronoun/time shift.",
            "examples": [
              {
                "question": "Convert “The team has submitted the report” to passive and correct “The doctor is working for two hours” if work continues now.",
                "solution": "The report has been submitted (by the team). The doctor has been working for two hours. Present perfect passive uses has/have been + V3; duration continuing now uses perfect progressive.",
                "solutionHi": "Report has been submitted. Doctor has been working for two hours. Passive mein has been + V3; duration ongoing mein has been + ing.",
                "source": "Related PYQ topic • English Dec 2024, 3014 Q2(b), Q5(b); original examples"
              }
            ],
            "mnemonic": "Passive: object → be in same tense → V3.",
            "meme": "Active: I finished the assignment. Passive: the assignment was finished. Reality: one more page."
          }
        ]
      },
      {
        "id": "u3",
        "title": "Oral Communication and Phonetics",
        "chapters": [
          {
            "title": "Speech sounds, vowels and consonants",
            "summary": "Phonetics describes sounds. Vowels have relatively unobstructed airflow; consonants involve constriction.",
            "summaryHi": "Phonetics speech sounds. Vowels airflow relatively open; consonants constriction.",
            "english": "Communication involves sender, message, channel, receiver, feedback and noise. Oral clarity depends on pronunciation, pace and context; barriers can be physical, linguistic or semantic. Phonetics studies production, transmission and perception of speech. Speech organs include lungs, vocal folds, tongue, lips, teeth, alveolar ridge, hard/soft palate. Vowels have relatively open vocal tract, classified by tongue height/backness and lip rounding; monophthongs relatively steady, diphthongs glide. Consonants classify by place, manner and voicing. Stops /p b t d k g/ obstruct then release; fricatives /f v s z/ narrow airflow; nasals /m n ŋ/ use nasal airflow. IPA conventions vary by accent.",
            "hinglish": "Communication sender-message-channel-receiver-feedback; noise/barrier clarity kam karta hai. Speech organs lungs, vocal folds, tongue, lips, teeth, alveolar ridge, palate. Vowels mein airway relatively open; tongue height/backness aur lips rounding se classification. Monophthong steady vowel, diphthong glide. Consonants place, manner aur voicing se. Stops closure/release, fricatives narrow airflow, nasals nose se air. Accent ke hisaab se IPA vary.",
            "examples": [
              {
                "question": "Distinguish fricatives and nasals with examples.",
                "solution": "Fricatives involve narrow constriction and turbulent airflow, e.g. /s/, /f/. Nasals have oral closure with lowered velum allowing nasal airflow, e.g. /m/, /n/, /ŋ/. Give examples: see, fan; man, sing.",
                "solutionHi": "Fricative narrow gap se friction: /s/ /f/. Nasal oral closure aur nose airflow: /m/ /n/ /ŋ/. Examples see/fan, man/sing.",
                "source": "Adapted concept • English Dec 2024, 3014 Q6, OCR draft"
              }
            ],
            "mnemonic": "Place = where, manner = how, voicing = vocal folds.",
            "diagramFlow": [
              "Lungs",
              "Vocal folds",
              "Oral / nasal tract",
              "Speech sound"
            ]
          },
          {
            "title": "Phonemes, syllables, stress and transcription",
            "summary": "Phoneme distinguishes meaning; syllable has a nucleus; stress highlights a syllable.",
            "summaryHi": "Phoneme meaning distinguish; syllable mein nucleus; stress syllable ko highlight.",
            "english": "A phoneme is a contrastive sound category, shown between slashes: /p/ and /b/ distinguish pat and bat. Phones are actual realizations shown in brackets. A syllable has a nucleus (often vowel), optional onset and coda. Stress gives prominence through duration, pitch and intensity; ˈ marks primary stress. Intonation is pitch movement across phrases and can signal question, emphasis or attitude. In IPA, English spelling is not reliable: ship /ʃɪp/, sheep /ʃiːp/, cat /kæt/, about /əˈbaʊt/ (common broad British-style transcription). Many teaching models use 12 monophthongs for a traditional British accent, not all English accents.",
            "hinglish": "Phoneme meaning change karne wali sound category: pat/bat /p/ /b/. Phone actual sound bracket mein. Syllable ka nucleus mostly vowel, onset before, coda after. Stress prominence, ˈ primary stress. Intonation phrase ki pitch movement, emphasis/question signal. Spelling aur sound same nahi: ship /ʃɪp/, sheep /ʃiːp/, about /əˈbaʊt/. Traditional British model 12 monophthongs padhata hai, accents mein difference hota hai.",
            "examples": [
              {
                "question": "Explain monophthongs versus diphthongs; transcribe “ship”, “sheep” and “about” in the stated accent convention.",
                "solution": "Monophthong quality stays relatively steady (e.g. /ɪ/, /iː/); diphthong glides (e.g. /aʊ/). ship /ʃɪp/, sheep /ʃiːp/, about /əˈbaʊt/. Different accents may use different conventions.",
                "solutionHi": "Monophthong steady /ɪ/ /iː/; diphthong glide /aʊ/. ship /ʃɪp/, sheep /ʃiːp/, about /əˈbaʊt/. Accent variation normal.",
                "source": "Related PYQ topic • English Dec 2024, 3014 Q7; original examples"
              }
            ],
            "mnemonic": "IPA records sounds, not letters.",
            "table": [
              [
                "Traditional British vowel",
                "Example"
              ],
              [
                "/iː/",
                "see"
              ],
              [
                "/ɪ/",
                "sit"
              ],
              [
                "/e/",
                "bed"
              ],
              [
                "/æ/",
                "cat"
              ],
              [
                "/ɑː/",
                "father"
              ],
              [
                "/ɒ/",
                "lot"
              ],
              [
                "/ɔː/",
                "thought"
              ],
              [
                "/ʊ/",
                "book"
              ],
              [
                "/uː/",
                "food"
              ],
              [
                "/ʌ/",
                "cup"
              ],
              [
                "/ɜː/",
                "bird"
              ],
              [
                "/ə/",
                "about (first syllable)"
              ]
            ]
          }
        ]
      },
      {
        "id": "u4",
        "title": "Reading and Official Writing",
        "chapters": [
          {
            "title": "Literary themes and comprehension",
            "summary": "Find main idea, supporting arguments and tone. Explain themes in your own words with examples.",
            "summaryHi": "Main idea, supporting points aur tone identify. Apne words mein theme aur example.",
            "english": "For comprehension, skim title/topic sentences, read closely for evidence, distinguish main idea from examples, infer only when supported, then answer precisely. The Secret of Work by Swami Vivekananda discusses action, character and freedom from attachment to rewards. A useful exam interpretation: work should develop character and serve a purpose beyond selfish reward; responsibility and nonattachment are compatible with doing work carefully.\n\nThe prescribed patriotism essay title concerns commitment to country beyond political/religious divisions. A general thematic answer can discuss shared civic responsibility, unity across differences and service to the public. The syllabus/online listings vary on author attribution; check the assigned original text before writing author-specific claims. This is thematic guidance, not a substitute for the assigned essay.",
            "hinglish": "Comprehension mein pehle skim, phir evidence ke saath read. Main idea aur examples alag, unsupported inference nahi. Vivekananda ke Secret of Work mein action, character aur reward se attachment kam karna central ideas. Work responsibly karo, sirf personal reward ke liye nahi.\n\nPatriotism essay title politics/religion divisions ke beyond national commitment par hai. Common civic responsibility, unity aur public service themes discuss kar sakte. Author attribution listings mein vary, assigned original text check karo; exact text-specific claims verify karna.",
            "examples": [
              {
                "question": "Explain the main idea of The Secret of Work in an exam-style paragraph.",
                "solution": "Vivekananda connects work with character formation and self-development. He encourages action guided by duty and a broader purpose rather than attachment to rewards or selfish motives. Nonattachment does not mean inactivity; it means performing work responsibly while not making personal reward the sole aim.",
                "solutionHi": "Work character aur self-development banata hai. Duty aur wider purpose ke liye kaam, reward ka excessive attachment nahi. Nonattachment laziness nahi; responsible action hai.",
                "source": "Adapted concept • English Dec 2024, 3014 Q9, OCR draft"
              }
            ],
            "mnemonic": "Theme → explanation → example → concluding sentence."
          },
          {
            "title": "Formal letters and academic writing",
            "summary": "Official letter: sender/date, recipient, subject, salutation, concise issue/request, closing and signature.",
            "summaryHi": "Official letter mein sender/date, recipient, subject, salutation, issue/request, closing/signature.",
            "english": "A formal letter communicates a specific issue to an appropriate authority. Use clear subject, respectful salutation, context with relevant identifiers (not public sensitive details), concise facts, requested action and polite close. Avoid slang or accusations; attach relevant evidence where appropriate. Academic writing uses topic sentence, supporting explanation, examples and conclusion; maintain objective tone and coherent paragraphs. In comprehension answers, answer the exact command (define, compare, explain, evaluate).",
            "hinglish": "Formal letter specific issue proper authority ko. Subject clear, salutation respectful, relevant details, facts, requested action aur closing. Slang/accusation avoid, evidence attach if needed. Academic paragraph topic sentence, explanation, example, conclusion. Question ka command define/compare/explain/evaluate follow.",
            "examples": [
              {
                "question": "Draft a short formal letter to the Registrar requesting review of a withheld result.",
                "solution": "To: The Registrar, [University]\nSubject: Request for review of withheld result\nRespected Sir/Madam,\nI am a B.Tech student of [college], roll number [roll number]. My result for [semester/session] is shown as withheld. I request you to kindly review the matter and inform me of any required documents or steps. I have attached the relevant examination details.\nYours faithfully,\n[Name]\n[Date]",
                "solutionHi": "English letter model: recipient, subject, respectful salutation, result issue, roll/semester details, review request, documents offer, closing. Actual details fill karo aur personal IDs sirf official channel par share karo.",
                "source": "Adapted concept • English Dec 2024, 3014 Q9 alternative, OCR draft"
              }
            ],
            "mnemonic": "Facts first, request clear, tone respectful."
          }
        ]
      }
    ]
  }
];

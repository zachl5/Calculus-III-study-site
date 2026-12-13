import{_ as e,f as t,g as n,h as r,m as i,p as a}from"./index-DvOryldb.js";import{d as o,f as s,u as c}from"./techniques-2ghdpz7U.js";import{n as l,t as u}from"./examAnswers-C5HjXQdS.js";import{a as d,c as f,d as p,i as m,l as h,n as g,o as _,p as v,r as y,t as b,u as x}from"./polynomial-DrAGHbqU.js";import{a as S,c as C,o as w,p as T,t as E}from"./exact-4AX38yVW.js";import{c as D,f as O,i as k,l as A,t as j,u as M}from"./poly2-Du1hnWND.js";import{c as N,m as ee,o as P}from"./common-Cb2zAOma.js";import{t as F}from"./figure-D8x0X86Y.js";import{n as I,t as te}from"./fieldDiagram-BszNFGyr.js";import{a as L,c as ne,l as R,n as re,o as z,r as ie,s as ae,t as oe,u as B}from"./divergence-Dh-TUBRY.js";import{t as se}from"./squarePlots-CSgDNhFV.js";import{c as ce,d as le,f as V,i as ue,m as de,p as fe,r as pe,s as me,t as he,u as ge}from"./greens-C7dqmDs5.js";var _e=I({label:`The field F = ⟨x − y, x + 2y⟩ crossing the circle of radius 2, which runs counterclockwise.`,field:(e,t)=>[e-t,e+2*t],curve:{points:te(2,48),closed:!0}}),ve=I({label:`Upward arrows that get longer going up, with a point P marked.`,field:(e,t)=>[0,1.5+.5*t],labeledPoints:[{at:[.9,0],text:`P`,offset:[.22,.22]}]}),ye=I({label:`Rightward arrows that are longer above P than below it, with a point P marked.`,field:(e,t)=>[1.5+.5*t,0],labeledPoints:[{at:[0,0],text:`P`,offset:[.22,.22]}]}),be=I({label:`The field F = ⟨x, y²⟩, with P1 above the line y = −1/2 and P2 below it.`,field:(e,t)=>[e,t*t],labeledPoints:[{at:[-1,1.5],text:`P₁`,offset:[.2,.2]},{at:[-1,-1.5],text:`P₂`,offset:[.2,.2]}],denseArrows:!0}),xe=String.raw`
<h2 id="flux" data-toc="Flux across a curve">Flux across a curve</h2>
<div class="figure-row">
  <figure>
    ${_e}
    <figcaption>This field crosses the circle outward all the way around, so its outward flux is positive.</figcaption>
  </figure>
  <div class="figure-notes">
    <p>
      Think of $\mathbf{v}$ as the velocity of water flowing in the plane. The <strong>flux</strong> of $\mathbf{v}$ across a curve $C$,
      $\text{Flux}_C(\mathbf{v})$, is the amount of water passing through $C$ per second, counted in the direction of a chosen
      unit normal $\mathbf{n}$. Water crossing the other way counts as negative.
    </p>
    <p>If $C$ is a line segment and $\mathbf{v}$ is constant, only the part of $\mathbf{v}$ along $\mathbf{n}$ carries water across, so</p>
    <div class="formula">$$\text{Flux}_C(\mathbf{v}) = (\mathbf{v} \cdot \mathbf{n})\,L(C)$$</div>
    <p>where $L(C)$ is the length of $C$.</p>
  </div>
</div>
<p>
  <strong>Example.</strong> $\mathbf{v} = \langle 2, 1 \rangle$ across the segment from $(0, 0)$ to $(3, 4)$, with $\mathbf{n}$ on the right as you go.
  The direction of travel is $\langle 3, 4 \rangle$; turning it $90^\circ$ clockwise gives $\langle 4, -3 \rangle$, so
  $\mathbf{n} = \frac{1}{5}\langle 4, -3 \rangle$ and $L(C) = 5$:
</p>
$$\text{Flux}_C(\mathbf{v}) = \left(\tfrac{8 - 3}{5}\right) \cdot 5 = 5$$

<h2 id="computing-flux" data-toc="Flux as an integral">Flux as an integral</h2>
<p>
  When $\mathbf{v}$ isn't constant or $C$ isn't straight, cut $C$ into short pieces, use $(\mathbf{v} \cdot \mathbf{n})\,\Delta s$ on each,
  and add them up with an integral:
</p>
<div class="formula">
  $$\text{Flux}_C(\mathbf{v}) = \int_C \mathbf{v} \cdot \mathbf{n}\,ds = \int_C \mathbf{v} \cdot d\mathbf{n}$$
</div>
<p>
  To compute it, write $\langle v_1, v_2 \rangle^\perp = \langle v_2, -v_1 \rangle$: the vector turned $90^\circ$ <strong>clockwise</strong>, with the
  same length. If $C$ is $\mathbf{r}(t)$, $a \le t \le b$, then $\mathbf{n} = \mathbf{r}'(t)^\perp / |\mathbf{r}'(t)|$ is the unit normal on the right
  of the direction of travel, and since $ds = |\mathbf{r}'(t)|\,dt$, the lengths cancel:
</p>
<div class="formula">
  $$\int_C \mathbf{v} \cdot d\mathbf{n} = \int_a^b \mathbf{v}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)^\perp\,dt$$
</div>
<ol>
  <li><strong>Parametrize</strong> $C$: $\mathbf{r}(t)$, $a \le t \le b$. For a closed curve, go counterclockwise so $\mathbf{r}'^\perp$ points outward.</li>
  <li><strong>Compute</strong> $\mathbf{r}'(t)$ and $\mathbf{r}'(t)^\perp$.</li>
  <li><strong>Substitute</strong> $x(t)$ and $y(t)$ into the formula for $\mathbf{v}$.</li>
  <li><strong>Integrate</strong> $\int_a^b \mathbf{v}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)^\perp\,dt$.</li>
</ol>
<p>
  <strong>Example.</strong> The flux of $\mathbf{v} = \langle x, y \rangle$ outward through the circle of radius $R$ centered at the origin. With
  $\mathbf{r}(t) = \langle R\cos t, R\sin t \rangle$, $0 \le t \le 2\pi$: $\mathbf{r}'(t) = \langle -R\sin t, R\cos t \rangle$, so
  $\mathbf{r}'(t)^\perp = \langle R\cos t, R\sin t \rangle$, and
</p>
$$\text{Flux} = \int_0^{2\pi} \langle R\cos t, R\sin t \rangle \cdot \langle R\cos t, R\sin t \rangle\,dt = \int_0^{2\pi} R^2\,dt = 2\pi R^2$$
<p>
  <strong>In terms of $dx$ and $dy$.</strong> Writing $\mathbf{v} = \langle P, Q \rangle$, $\mathbf{v} \cdot \mathbf{r}'^\perp = P\,y' - Q\,x'$, so
  $\oint_C \mathbf{v} \cdot \mathbf{n}\,ds = \oint_C P\,dy - Q\,dx$. Compare the circulation, $\oint_C P\,dx + Q\,dy$: the flux swaps $dx$ and $dy$
  and puts the minus sign on the $Q\,dx$ term.
</p>
<p>
  <strong>Example.</strong> The outward flux of $\mathbf{F} = \langle x - y, x + 2y \rangle$ across the circle $x^2 + y^2 = 4$ (the picture above). With
  $x = 2\cos t$, $y = 2\sin t$, $dx = -2\sin t\,dt$, and $dy = 2\cos t\,dt$:
</p>
$$\begin{aligned} P\,dy &= (2\cos t - 2\sin t)(2\cos t)\,dt = \left(4\cos^2 t - 4\sin t\cos t\right)dt \\ -Q\,dx &= -(2\cos t + 4\sin t)(-2\sin t)\,dt = \left(4\sin t\cos t + 8\sin^2 t\right)dt \end{aligned}$$
<p>The $\sin t\cos t$ terms cancel, and $\cos^2 t$ and $\sin^2 t$ each integrate to $\pi$ over a full turn:</p>
$$\oint_C \mathbf{F} \cdot \mathbf{n}\,ds = \int_0^{2\pi} \left(4\cos^2 t + 8\sin^2 t\right)dt = 4\pi + 8\pi = 12\pi$$
<!-- tools -->

<h2 id="incompressible" data-toc="Incompressible fluids">Incompressible fluids</h2>
<p>
  Could $\mathbf{v} = \langle x, y \rangle$ be the velocity of water in a real (2D) river, flowing steadily? <strong>No.</strong> Its flux out of the circle
  of radius $R$ is $2\pi R^2$ per second, but the disk inside holds only $\pi R^2$ of water: it would all flow out in half a second.
</p>
<p>
  Water is an <strong>incompressible fluid</strong>: its volume stays (very nearly) the same when the pressure changes. So in a stable flow, as much
  water flows into any region as flows out:
</p>
<div class="formula">
  $$\text{For stable flow of an incompressible fluid:} \quad \oint_C \mathbf{v} \cdot d\mathbf{n} = 0 \text{ for every closed curve } C$$
</div>

<h2 id="flux-form" data-toc="The Divergence Theorem">The Divergence Theorem in 2D</h2>
<p>
  Since $\mathbf{v} \cdot \mathbf{w}^\perp = -\mathbf{v}^\perp \cdot \mathbf{w}$, the flux is an ordinary line integral:
  $\int_C \mathbf{v} \cdot d\mathbf{n} = -\int_C \mathbf{v}^\perp \cdot d\mathbf{r}$. For $\mathbf{v} = \langle P, Q \rangle$ and $C = \partial D$,
  that's $\oint_C \langle -Q, P \rangle \cdot d\mathbf{r}$, and Green's Theorem turns it into a double integral:
</p>
<div class="formula">
  $$\oint_{\partial D} \mathbf{v} \cdot d\mathbf{n} = \iint_D \left(\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}\right)dA$$
</div>
<p>
  Here $\mathbf{n}$ is the <strong>outward</strong> normal to $D$. The integrand is the <strong>divergence</strong> of $\mathbf{v}$ (next section): the total flux
  out of $C$ is the total divergence inside it. It's also called the flux form of Green's Theorem; side by side with the circulation form:
</p>
$$\oint_C \mathbf{F} \cdot \mathbf{n}\,ds = \iint_D \operatorname{div}\mathbf{F}\,dA \qquad\qquad \oint_C \mathbf{F} \cdot \mathbf{T}\,ds = \iint_D (\operatorname{curl}\mathbf{F}) \cdot \mathbf{k}\,dA$$
<p>
  The same conditions as Green's Theorem apply: $C$ is a piecewise-smooth simple closed curve bounding $D$, and $P$ and $Q$ have continuous partial
  derivatives on $D$. For a region with a hole, the boundary includes the inner curve, where the outward normal points <em>into</em> the hole.
</p>
<p>
  <strong>Example.</strong> The circle example again: $\operatorname{div}\mathbf{F} = 1 + 2 = 3$, a constant, so the flux is $3$ times the area of the disk:
</p>
$$\oint_C \mathbf{F} \cdot \mathbf{n}\,ds = \iint_D 3\,dA = 3 \cdot 4\pi = 12\pi$$
<p>
  <strong>Example.</strong> $\mathbf{F} = \langle x^2 + e^{-y^2}, \; xy \rangle$ across the rectangle with vertices $(0, 0)$, $(3, 0)$, $(3, 2)$, $(0, 2)$. The
  $e^{-y^2}$ would be hard along $C$, but it depends only on $y$, so it's gone from $\operatorname{div}\mathbf{F} = 2x + x = 3x$:
</p>
$$\begin{aligned} \oint_C \mathbf{F} \cdot \mathbf{n}\,ds &= \int_0^2\int_0^3 3x\,dx\,dy \\ &= \int_0^2 \frac{27}{2}\,dy = 27 \end{aligned}$$

<h2 id="divergence" data-toc="Divergence">Divergence</h2>
<p>
  The <strong>divergence</strong> of $\mathbf{v} = \langle P, Q \rangle$ adds each component's derivative with respect to its own variable. It's a scalar.
  With $\nabla = \left\langle \frac{\partial}{\partial x}, \frac{\partial}{\partial y} \right\rangle$, it's a dot product:
</p>
<div class="formula">
  $$\operatorname{div}\mathbf{v} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} = \nabla \cdot \mathbf{v} \qquad \text{in space: } \operatorname{div}\mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}$$
</div>
<p>
  By the Divergence Theorem, $\operatorname{div}\mathbf{v}$ at a point is the flux out of a tiny region around it, per unit area:
</p>
<ul>
  <li>$\operatorname{div}\mathbf{v} > 0$ at a point: a <strong>source</strong>. More fluid leaves a small region around it than enters.</li>
  <li>$\operatorname{div}\mathbf{v} < 0$: a <strong>sink</strong>. More enters than leaves.</li>
  <li>
    $\operatorname{div}\mathbf{v} = 0$ everywhere: whatever flows in flows out. For an incompressible fluid the flux across every closed curve is $0$,
    so $\iint_D \operatorname{div}\mathbf{v}\,dA = 0$ for every region $D$, and that forces
    <strong>$\operatorname{div}\mathbf{v} = 0$ for a stable flow of an incompressible fluid</strong>. ($\langle x, y \rangle$ has divergence $2$: not water.)
  </li>
</ul>
<p>
  <strong>Example.</strong> For $\mathbf{F} = \langle x^2y, \; xy^3 - y \rangle$, $\operatorname{div}\mathbf{F} = 2xy + 3xy^2 - 1$. At $(1, -1)$ it's
  $-2 + 3 - 1 = 0$. In space, $\mathbf{F} = \langle x^2z, \; xy^2, \; yz^3 \rangle$ has $\operatorname{div}\mathbf{F} = 2xz + 2xy + 3yz^2$.
</p>
<p>
  <strong>Curl.</strong> The other derivative of a field in 16.5 is the <strong>curl</strong>, a vector that measures rotation:
</p>
$$\operatorname{curl}\mathbf{F} = \nabla \times \mathbf{F} = \left\langle \frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z},\; \frac{\partial P}{\partial z} - \frac{\partial R}{\partial x},\; \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right\rangle$$
<p>
  For example, $\mathbf{F} = \langle yz, \; x^2, \; xz \rangle$ has $\operatorname{curl}\mathbf{F} = \langle 0, \; y - z, \; 2x - z \rangle$. If
  $\operatorname{curl}\mathbf{F} = \mathbf{0}$, $\mathbf{F}$ is <strong>irrotational</strong>, and on all of $\mathbb{R}^3$ that means $\mathbf{F}$ is
  conservative. For a field in the plane, $P$ and $Q$ don't depend on $z$ and $R = 0$, so only the last component is left:
  $\operatorname{curl}\mathbf{F} = (Q_x - P_y)\,\mathbf{k}$, the integrand in Green's Theorem from 16.4.
</p>

<h2 id="stretch" data-toc="Stretch factor">Divergence as a stretch factor</h2>
<p>
  A flow moves things around: drop a piece of wood in at $(x, y)$, and $t$ seconds later it's at $T_t(x, y)$. For a short time $\Delta t$, each
  point moves about $\Delta t$ times its velocity:
</p>
$$T_{\Delta t}(x, y) \approx \left(x + \Delta t\,P(x, y), \; y + \Delta t\,Q(x, y)\right)$$
<p>Its Jacobian, the factor it stretches areas by, is about $1$ plus $\Delta t$ times the divergence:</p>
$$J(T_{\Delta t}) \approx \begin{vmatrix} 1 + \Delta t\,P_x & \Delta t\,P_y \\ \Delta t\,Q_x & 1 + \Delta t\,Q_y \end{vmatrix} = 1 + \Delta t\,(P_x + Q_y) + (\Delta t)^2(P_xQ_y - P_yQ_x) \approx 1 + \Delta t\,\operatorname{div}\mathbf{v}$$
<p>
  So a small patch near a point grows when $\operatorname{div}\mathbf{v} > 0$ and shrinks when it's negative, and keeps its area when it's $0$: an
  incompressible fluid can't be stretched.
</p>
<p>
  <strong>Example.</strong> In the flow $\mathbf{v} = \langle x^2, \; xy \rangle$ (cm/s), $\operatorname{div}\mathbf{v} = 2x + x = 3x$, which is $3$ at $(1, 2)$. A 4 cm²
  patch of dye there covers about $(1 + 0.1 \cdot 3) \cdot 4 = 5.2$ cm² a tenth of a second later.
</p>

<h2 id="pictures" data-toc="Reading a picture">Reading divergence and curl from a picture</h2>
<div class="figure-row">
  <figure>
    ${ve}
    <figcaption>Arrows that get longer in the direction they point: $\operatorname{div}\mathbf{F} > 0$ at $P$.</figcaption>
  </figure>
  <div class="figure-notes">
    <p>
      <strong>Divergence:</strong> picture a small box around $P$. If the arrows get <em>longer</em> in the direction they point, fluid leaves the
      box faster than it enters, so $\operatorname{div}\mathbf{F} > 0$. If they get shorter, $\operatorname{div}\mathbf{F} < 0$. If their length
      only changes <em>sideways</em> to the flow, or doesn't change, $\operatorname{div}\mathbf{F} = 0$.
    </p>
    <p>Here $\mathbf{F} = \langle 0, 1.5 + 0.5y \rangle$, so $\operatorname{div}\mathbf{F} = 0.5$: positive, as the picture shows.</p>
  </div>
</div>
<div class="figure-row">
  <figure>
    ${be}
    <figcaption>$\mathbf{F} = \langle x, y^2 \rangle$: $P_1$ is a source and $P_2$ is a sink.</figcaption>
  </figure>
  <div class="figure-notes">
    <p>
      <strong>Sources and sinks.</strong> Near $P_1$, the arrows leaving a small box are longer than the ones arriving, so the net flow is outward and
      $P_1$ is a source. Near $P_2$, the arrows arriving are longer, so the net flow is inward and $P_2$ is a sink.
    </p>
    <p>
      To check with the formula: $\operatorname{div}\mathbf{F} = 1 + 2y$. At $P_1$, $y > 0$, so $\operatorname{div}\mathbf{F} > 0$; at $P_2$,
      $y < -1$, so $\operatorname{div}\mathbf{F} < 0$. The same formula tells you where the divergence is positive: here, above the line $y = -\frac{1}{2}$.
    </p>
  </div>
</div>
<div class="figure-row">
  <figure>
    ${ye}
    <figcaption>Arrows longer above $P$ than below: a paddle wheel at $P$ turns clockwise, so $\operatorname{curl}\mathbf{F}$ points into the page.</figcaption>
  </figure>
  <div class="figure-notes">
    <p>
      <strong>Curl:</strong> picture a small paddle wheel at $P$. If the flow pushes harder on one side than the other, the wheel turns.
      Counterclockwise means $\operatorname{curl}\mathbf{F}$ points out of the page ($\mathbf{k}$); clockwise means into the page ($-\mathbf{k}$);
      no turning means $\operatorname{curl}\mathbf{F} = \mathbf{0}$ (right-hand rule: curl your fingers the way the wheel turns).
    </p>
    <p>Here $\mathbf{F} = \langle 1.5 + 0.5y, 0 \rangle$, so $Q_x - P_y = -0.5$ and $\operatorname{curl}\mathbf{F} = -0.5\,\mathbf{k}$. Its divergence is $0$: the length changes across the flow, not along it.</p>
  </div>
</div>

<h2 id="flow-rate" data-toc="Fluid flowing out of a region">Fluid flowing out of a region</h2>
<p>
  If $\mathbf{F}$ is a fluid's velocity, the outward flux across the boundary of $D$ is the net rate fluid flows out of $D$, in area per unit time.
  The rate it flows <em>in</em> is the negative. By the Divergence Theorem, that rate is the total divergence over $D$, so an
  incompressible fluid ($\operatorname{div}\mathbf{F} = 0$) has no net flow into or out of any region.
</p>
<p>
  <strong>Example.</strong> For $\mathbf{F} = \langle 2x - y, \; x^2 - y \rangle$, $\operatorname{div}\mathbf{F} = 2 - 1 = 1$, so fluid leaves the quarter
  disk $x^2 + y^2 \le 9$, $x \ge 0$, $y \ge 0$ at the rate of its area, $\frac{9\pi}{4}$, and flows in at the rate $-\frac{9\pi}{4}$.
</p>

<h2 id="common-mistakes">Common mistakes</h2>
<ul>
  <li><strong>Turning $\mathbf{r}'$ the wrong way.</strong> $\langle x', y' \rangle^\perp = \langle y', -x' \rangle$ turns clockwise, which points outward when $C$ runs counterclockwise. $\langle -y', x' \rangle$ points inward and flips the sign.</li>
  <li><strong>The sign in $P\,dy - Q\,dx$.</strong> With $C$ counterclockwise, this gives the <em>outward</em> flux. $Q\,dx - P\,dy$ is the inward flux.</li>
  <li><strong>Forgetting $L(C)$</strong> for a constant field across a segment, or using $\mathbf{r}'^\perp$ without dividing by its length when you need the unit normal $\mathbf{n}$.</li>
  <li><strong>Mixing up divergence and curl.</strong> Flux uses $\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}$ (each component with its own variable, added). Circulation uses $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$.</li>
  <li><strong>Treating divergence as a vector.</strong> $\operatorname{div}\mathbf{F}$ is a number at each point; $\operatorname{curl}\mathbf{F}$ is a vector.</li>
  <li><strong>Reading length changes the wrong way in a picture.</strong> Divergence comes from length changing <em>along</em> the flow; curl from length changing <em>across</em> it.</li>
  <li><strong>Using the Divergence Theorem on a curve that isn't closed</strong>, or around a point where $\mathbf{F}$ isn't defined.</li>
</ul>
`,H=String.raw`\oint_C \mathbf{F} \cdot \mathbf{n}\,ds`;function U(e,t){let{value:n,steps:r}=e.integrate(t),i=P(M(t,[`x`,`y`]));return{answer:n,steps:[{explanation:`$C$ is the boundary of the region $D$${e.shape===`polygon`?` inside it`:``}, and $\\mathbf{n}$ points out of $D$, so the Divergence Theorem (the flux form of Green's Theorem) turns the flux into a double integral of the divergence.`,tex:String.raw`${H} = \iint_D \operatorname{div}\mathbf{F}\,dA = \iint_D ${i}\,dA`,lessonSection:B.theorem},...r]}}function Se(e){let n=()=>t([[1,1],[2,1],[3,1],[1,2],[2,2]],e);return t([()=>({region:V(t([1,2,3],e),t([1,2,3],e)),maxTerms:2}),()=>({region:fe(...n()),maxTerms:1}),()=>({region:me(...n()),maxTerms:1}),()=>({region:ge(t([1,2],e)),maxTerms:1}),()=>({region:ce(t([1,2,3],e)),maxTerms:2}),()=>({region:de(...t([[1,2],[1,3],[2,3]],e)),maxTerms:2}),()=>({region:le(t([1,2,3],e)),maxTerms:2})],e)()}function Ce(e){let n=e()<.5,[r,i]=n?[t([1,2,3],e),t([1,2],e)]:[t([1,2],e),t([1,2],e)],a=n?V(r,i):fe(r,i),o=n?pe(r,i):ue(r,i),{P:c,Q:l,div:u,divStep:d}=L(e,!1,[1,2,3,-1],1),f=ne(c,l),m=o.map(e=>he(e,O(l.poly,-1),c.poly)),h=m.reduce((e,{value:t})=>g(e,t),x(0)),_=U(a,u),v=[{explanation:`(a) Directly. Going around $C$ counterclockwise, the outward normal makes $\\mathbf{F} \\cdot \\mathbf{n}\\,ds = P\\,dy - Q\\,dx$. Go around one side at a time: write $x$ and $y$ in terms of one variable, along with $dx$ and $dy$, and substitute.`,tex:String.raw`${H} = ${f}`,lessonSection:B.direct,technique:s},...m.map(({step:e})=>e),{explanation:`Add the sides.`,tex:String.raw`${H} = ${m.map(({value:e})=>P(p(e))).join(` + `)} = ${p(h)}`},{...d,explanation:`(b) With the Divergence Theorem. ${d.explanation}`},..._.steps,{explanation:`Both methods give the same flux.`,tex:String.raw`${H} = ${C(_.answer)}`}];return{problem:N(`Find the outward flux of $\\mathbf{F}$ across $C$ by two methods: (a) directly, and (b) using the Divergence Theorem. $C$ is ${a.curveText}.`,z(c,l),_.answer,C(_.answer),v,a.figure(!1)),field:R(ae(c,l)),pieces:a.loops.flat()}}function we(e){let{region:t,maxTerms:n}=Se(e),{P:r,Q:i,div:a,divStep:o}=L(e,!0,void 0,n),{answer:s,steps:c}=U(t,a);return{problem:N(`Use the Divergence Theorem to find the outward flux of $\\mathbf{F}$ across $C$, where $C$ is ${t.curveText}.`,z(r,i),s,C(s),[o,...c,{explanation:`So the outward flux is`,tex:String.raw`${H} = ${C(s)}`}],t.figure(!1)),field:R(ae(r,i)),pieces:t.loops.flat()}}function Te(e){let n=t([()=>V(t([1,2,3],e),t([1,2,3],e)),()=>ce(t([1,2,3],e)),()=>le(t([1,2,3],e)),()=>de(...t([[1,2],[1,3],[2,3]],e))],e)(),r=e()<.4,{P:i,Q:a,div:o,divStep:s}=L(e,!1),{answer:c,steps:l}=U(n,o),u=r?T(c,x(-1)):c,d={explanation:r?`Fluid flowing out of $D$ crosses its boundary in the direction of the outward normal, so the rate it flows out is the outward flux $\\oint_C \\mathbf{F} \\cdot \\mathbf{n}\\,ds$. The rate it flows in is the negative of that.`:`Fluid flowing out of $D$ crosses its boundary in the direction of the outward normal, so the net rate it flows out is the outward flux $\\oint_C \\mathbf{F} \\cdot \\mathbf{n}\\,ds$.`,tex:r?String.raw`\text{rate in} = -${H}`:String.raw`\text{rate out} = ${H}`,lessonSection:B.flow},f=r?{explanation:`Flip the sign for the rate in.`,tex:String.raw`\text{rate in} = -${P(C(c))} = ${C(u)}`}:{explanation:`So the net rate out is`,tex:String.raw`\text{rate out} = ${C(u)}`};return{problem:N(`A fluid flows in the plane with velocity field $\\mathbf{F}$. Use the Divergence Theorem to find the net rate at which the fluid flows ${r?`into`:`out of`} the region $D$, where the boundary of $D$ is ${n.curveText}. (A negative answer means it flows the other way.)`,z(i,a),u,C(u),[d,s,...l,f],n.figure(!1)),field:R(ae(r?{poly:O(i.poly,-1),extra:null}:i,r?{poly:O(a.poly,-1),extra:null}:a)),pieces:n.loops.flat()}}var Ee=[{build:Ce}],De=[{build:we}],Oe=[{build:Te}],ke=[`Positive`,`Negative`,`Zero`];function Ae(e){let n={Positive:1,Negative:-1,Zero:0}[l(u.circleFluxSign,e)],r=i(()=>re(e),e=>Math.sign(e.div)!==n),a=t([[0,0],[.9,.9],[-.9,.9],[.9,-.9],[-.9,-.9],[.9,0],[0,-.9]],e),o=.75,s=ke[n>0?0:n<0?1:2],c=te(o,48).map(([e,t])=>[e+a[0],t+a[1]]),d=r.divReason.replace(/a small box (around|at) \$P\$/g,`any small box`);return{field:r,center:a,radius:o,problem:{promptHtml:`The vector field $\\mathbf{F}$ is shown in the $xy$-plane, with the circle $C$ drawn on it. Let $\\mathbf{n}$ be the outward-pointing normal to $C$ in the plane. Is the 2D flux $\\displaystyle\\oint_C \\mathbf{F} \\cdot \\mathbf{n}\\,ds$ positive, negative, or zero?`,givenTex:``,figureHtml:I({label:`A vector field in the plane with a circle C drawn on it.`,field:r.F,curve:{points:c,closed:!0,noArrows:!0}}),choices:ke,correctChoice:s,wrongChoiceHint:`By the Divergence Theorem in 2D, the outward flux is the integral of div F over the disk inside C. What is the sign of div F there?`,answerTex:String.raw`\text{${s}}`,steps:[{explanation:`By the Divergence Theorem in 2D, the outward flux across $C$ is the integral of $\\operatorname{div}\\mathbf{F}$ over the disk $R$ inside it. So you only need the sign of $\\operatorname{div}\\mathbf{F}$ inside $C$.`,tex:String.raw`\oint_C \mathbf{F} \cdot \mathbf{n}\,ds = \iint_R \operatorname{div}\mathbf{F}\,dA`,lessonSection:B.theorem},{explanation:`Read the divergence from the arrows. ${d} This pattern is the same everywhere in the picture, so $\\operatorname{div}\\mathbf{F}$ is ${s.toLowerCase()} all over the disk, and so is the flux.`,tex:String.raw`\operatorname{div}\mathbf{F} ${n>0?`> 0`:n<0?`< 0`:`= 0`} \quad\Rightarrow\quad \oint_C \mathbf{F} \cdot \mathbf{n}\,ds ${n>0?`> 0`:n<0?`< 0`:`= 0`}`,lessonSection:B.pictures}]}}}var je=[{build:Ae}],W=[`x`,`y`],G=(e,t)=>String.raw`\left\langle ${e},\ ${t} \right\rangle`,K=([e,t])=>`(${e}, ${t})`,q=(e,t,n=String.raw`\mathbf{v}`)=>String.raw`${n}(x, y) = ${G(M(e,W),M(t,W))}`,J=(e,t)=>j(D(e,0),D(t,1));function Me(e,t,n){return{explanation:n,tex:String.raw`\operatorname{div}\mathbf{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} = ${M(D(e,0),W)} ${Y(M(D(t,1),W))} = ${M(J(e,t),W)}`,lessonSection:B.divergence}}var Y=e=>e.startsWith(`-`)?`- ${e.slice(1)}`:`+ ${e}`,Ne=[[3,4],[4,3],[-3,4],[4,-3],[0,2],[0,3],[2,0],[-3,0],[0,-2],[-4,3]];function Pe(e){let{v:n,A:r,d:a,flux:o}=i(()=>{let n=[t([-3,-2,-1,0,1,2,3],e),t([-3,-2,-1,0,1,2,3],e)],r=[t([-2,-1,0,1],e),t([-2,-1,0,1],e)],i=t(Ne,e);return{v:n,A:r,d:i,flux:n[0]*i[1]-n[1]*i[0]}},({flux:e})=>e===0),s=[r[0]+a[0],r[1]+a[1]],c=Math.hypot(...a),l=[a[1],-a[0]],u=x(o,c),d=ee(r,s),f=[{explanation:`$C$ is a straight segment and $\\mathbf{v}$ is constant, so the flux is $\\mathbf{v} \\cdot \\mathbf{n}$ times the length of $C$. The direction of travel is $B - A$; turning it $90^\\circ$ clockwise ($\\langle a, b \\rangle^\\perp = \\langle b, -a \\rangle$) gives the normal on the right, and dividing by its length makes it a unit normal.`,tex:String.raw`B - A = ${G(String(a[0]),String(a[1]))}, \quad (B - A)^{\perp} = ${G(String(l[0]),String(l[1]))}, \quad L(C) = ${c}, \quad \mathbf{n} = \tfrac{1}{${c}}${G(String(l[0]),String(l[1]))}`,lessonSection:B.flux},{explanation:`Dot $\\mathbf{v}$ with $\\mathbf{n}$, then multiply by the length.${o<0?` It's negative: the water crosses $C$ toward the left side, against $\\mathbf{n}$.`:``}`,tex:String.raw`\text{Flux}_C(\mathbf{v}) = (\mathbf{v} \cdot \mathbf{n})\,L(C) = ${p(u)} \cdot ${c} = ${o}`}];return{problem:N(`Water flows across the plane with constant velocity $\\mathbf{v}$ (in m/s). Let $C$ be the segment from $A = ${K(r)}$ to $B = ${K(s)}$, with unit normal $\\mathbf{n}$ on the right as you go from $A$ to $B$. Find $\\text{Flux}_C(\\mathbf{v})$, the area of water crossing $C$ per second in the direction of $\\mathbf{n}$.`,String.raw`\mathbf{v} = ${G(String(n[0]),String(n[1]))}`,w(x(o)),String(o),f,F({loops:[[d]],points:[r,s],ariaLabel:`The segment C from ${K(r)} to ${K(s)}, with an arrow showing the direction of travel.`})),field:R(()=>n),pieces:[d]}}function X(e,t){return e===0?``:`${e===1?``:e===-1?`-`:e}${t}`}function Z(e){let t=e.filter(e=>e!==``);return t.length===0?`0`:t.map((e,t)=>t===0?e:Y(e)).join(` `)}var Fe=[{name:`full`,end:String.raw`2\pi`,t1:2*Math.PI,half:x(1),sinCos:x(0),words:e=>`the circle $x^2 + y^2 = ${e*e}$, traced counterclockwise (here $\\mathbf{n}$ is the outward normal)`},{name:`half`,end:String.raw`\pi`,t1:Math.PI,half:x(1,2),sinCos:x(0),words:e=>`the upper half of the circle $x^2 + y^2 = ${e*e}$, from $(${e}, 0)$ to $(${-e}, 0)$ (here $\\mathbf{n}$ points away from the origin)`},{name:`quarter`,end:String.raw`\frac{\pi}{2}`,t1:Math.PI/2,half:x(1,4),sinCos:x(1,2),words:e=>`the quarter of the circle $x^2 + y^2 = ${e*e}$ in the first quadrant, from $(${e}, 0)$ to $(0, ${e})$ (here $\\mathbf{n}$ points away from the origin)`}];function Ie(e){let n=t([1,2,3],e),r=t(Fe,e),a=[-2,-1,0,1,2,3],{a:o,b:s,c,d:l,answer:u}=i(()=>{let[i,o,s,c]=[0,1,2,3].map(()=>t(a,e)),l=n*n;return{a:i,b:o,c:s,d:c,answer:E(S(x(l*(i+c)*r.half.num,r.half.den)),w(x(l*(o+s)*r.sinCos.num,r.sinCos.den)))}},({a:e,b:t,c:n,d:r,answer:i})=>e===0&&t===0||n===0&&r===0||[...i.values()].every(({c:e})=>e.num===0)),d=A([o,1,0],[s,0,1]),f=A([c,1,0],[l,0,1]),m=n*n,h={at:e=>[n*Math.cos(e),n*Math.sin(e)],t0:0,t1:r.t1},g=String.raw`\cos t`,_=String.raw`\sin t`,v=n===1?``:String(n),y=(e,t)=>e===0?``:X(m*e,t),b=p(r.half),T=e=>e===0?``:`${p(x(m*e*r.half.num,r.half.den))}\\pi`.replace(/^1\\pi/,`\\pi`).replace(/^-1\\pi/,`-\\pi`),D=[{explanation:`Parametrize $C$.`,tex:String.raw`\mathbf{r}(t) = ${G(`${v}${g}`,`${v}${_}`)}, \quad 0 \le t \le ${r.end}`,lessonSection:B.direct},{explanation:`Find $\\mathbf{r}'(t)$, and turn it $90^\\circ$ clockwise: $\\langle x', y' \\rangle^\\perp = \\langle y', -x' \\rangle$. Going counterclockwise around the origin, this points away from it, the direction $\\mathbf{n}$ points.`,tex:String.raw`\mathbf{r}'(t) = ${G(`-${v}${_}`,`${v}${g}`)}, \quad \mathbf{r}'(t)^{\perp} = ${G(`${v}${g}`,`${v}${_}`)}`},{explanation:`Substitute $x = ${v}\\cos t$ and $y = ${v}\\sin t$ into $\\mathbf{v}$.`,tex:String.raw`\mathbf{v}(\mathbf{r}(t)) = ${G(Z([X(n*o,g),X(n*s,_)]),Z([X(n*c,g),X(n*l,_)]))}`},{explanation:`Dot it with $\\mathbf{r}'(t)^\\perp$.`,tex:String.raw`\mathbf{v}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)^{\perp} = ${Z([y(o,String.raw`\cos^2 t`),y(s+c,String.raw`\sin t\cos t`),y(l,String.raw`\sin^2 t`)])}`},{explanation:`Integrate. From $0$ to $${r.end}$, $\\cos^2 t$ and $\\sin^2 t$ each integrate to $${b===`1`?``:b}\\pi$${r.name===`quarter`?`, and $\\sin t\\cos t$ integrates to $\\frac{1}{2}$`:`, and $\\sin t\\cos t$ integrates to $0$`}.`,tex:String.raw`\text{Flux}_C(\mathbf{v}) = \int_0^{${r.end}} \mathbf{v}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)^{\perp}\,dt = ${Z([T(o),r.name===`quarter`?p(x(m*(s+c),2)).replace(/^0$/,``):``,T(l)])} = ${C(u)}`}];return{problem:N(`Find the flux of $\\mathbf{v}$ across $C$, $\\int_C \\mathbf{v} \\cdot \\mathbf{n}\\,ds$, where $C$ is ${r.words(n)} and $\\mathbf{n} = \\mathbf{r}'(t)^\\perp / |\\mathbf{r}'(t)|$ is the unit normal on the right of the direction of travel.`,q(d,f),u,C(u),D,F({loops:[[h]],ariaLabel:`The curve C: ${r.words(n).replace(/\$/g,``)}, with arrows showing the direction of travel.`})),field:R((e,t)=>[k(d,e,t),k(f,e,t)]),pieces:[h]}}function Le(e,t,n){let r=(e,t)=>Array.from({length:t},()=>e).reduce(_,f(1));return b(...e.map(e=>v(_(r(t,e.i),r(n,e.j)),e.c)))}function Re(e){let[n,r]=t([[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],e);return A([t([1,2,3,-1,-2],e),n,r])}function ze(e){let n=t([1,2],e),r=t([()=>({x:f(0,1),y:f(0,0,1),end:n,words:`the parabola $y = x^2$ from $(0, 0)$ to $(${n}, ${n*n})$`,rTex:G(`t`,`t^2`)}),()=>({x:f(0,0,1),y:f(0,1),end:n,words:`the parabola $x = y^2$ from $(0, 0)$ to $(${n*n}, ${n})$`,rTex:G(`t^2`,`t`)}),()=>{let n=[t([-1,0,1],e),t([-1,0,1],e)],r=t([[2,1],[1,2],[2,-1],[-1,2],[3,0],[0,2],[1,1]],e),i=[n[0]+r[0],n[1]+r[1]];return{x:f(n[0],r[0]),y:f(n[1],r[1]),end:1,words:`the segment from $${K(n)}$ to $${K(i)}$`,rTex:G(h(f(n[0],r[0])),h(f(n[1],r[1])))}}],e)(),a=m(r.x),o=m(r.y),{P:s,Q:c,Pt:l,Qt:u,integrand:g,value:S}=i(()=>{let t=Re(e),n=Re(e),i=Le(t,r.x,r.y),s=Le(n,r.x,r.y),c=b(_(i,o),v(_(s,a),x(-1)));return{P:t,Q:n,Pt:i,Qt:s,integrand:c,value:d(y(c),x(r.end))}},({P:e,Q:t,value:n})=>n.num===0||e[0].i+e[0].j===0&&t[0].i+t[0].j===0),C=e=>r.x.reduce((t,n,r)=>t+n.num/n.den*e**r,0),T=e=>r.y.reduce((t,n,r)=>t+n.num/n.den*e**r,0),E={at:e=>[C(e),T(e)],t0:0,t1:r.end},D=y(g),O=[{explanation:`Parametrize $C$.`,tex:String.raw`\mathbf{r}(t) = ${r.rTex}, \quad 0 \le t \le ${r.end}`,lessonSection:B.direct},{explanation:`Find $\\mathbf{r}'(t)$, and turn it $90^\\circ$ clockwise: $\\langle x', y' \\rangle^\\perp = \\langle y', -x' \\rangle$. That's the normal on the right of the direction of travel.`,tex:String.raw`\mathbf{r}'(t) = ${G(h(a),h(o))}, \quad \mathbf{r}'(t)^{\perp} = ${G(h(o),h(v(a,x(-1))))}`},{explanation:`Substitute $x(t)$ and $y(t)$ into $\\mathbf{v}$.`,tex:String.raw`\mathbf{v}(\mathbf{r}(t)) = ${G(h(l),h(u))}`},{explanation:`Dot it with $\\mathbf{r}'(t)^\\perp$ and expand.`,tex:String.raw`\mathbf{v}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)^{\perp} = ${h(g)}`},{explanation:`Integrate.`,tex:String.raw`\text{Flux}_C(\mathbf{v}) = \int_0^{${r.end}} \left(${h(g)}\right)dt = \Big[${h(D)}\Big]_0^{${r.end}} = ${p(S)}`}];return{problem:N(`Find the flux of $\\mathbf{v}$ across $C$, $\\int_C \\mathbf{v} \\cdot \\mathbf{n}\\,ds$, where $C$ is ${r.words} and $\\mathbf{n} = \\mathbf{r}'(t)^\\perp / |\\mathbf{r}'(t)|$ is the unit normal on the right of the direction of travel.`,q(s,c),w(S),p(S),O,F({loops:[[E]],ariaLabel:`The curve C: ${r.words.replace(/\$/g,``)}, with an arrow showing the direction of travel.`})),field:R((e,t)=>[k(s,e,t),k(c,e,t)]),pieces:[E]}}var Q=[`A`,`B`,`C`,`D`];function Be(e){let{c:n,i:r,j:a}=i(()=>({c:t([1,2,3,-1,-2],e),i:t([1,1,2],e),j:t([0,0,1],e)}),({c:e,i:t,j:n})=>e*t%(n+1)!==0),o=e()<.6?[t([[1,0,1],[2,0,2],[-1,0,2],[3,0,0]],e)]:[],s=e()<.6?[t([[1,1,0],[-2,2,0],[1,2,0],[-1,0,0]],e)]:[];return{P:A([n,r,a],...o),Q:A([-n*r/(a+1),r-1,a+1],...s)}}function Ve(n){let i=Be(n),a=[{P:i.P,Q:O(i.Q,-1)},{P:i.Q,Q:i.P},{P:j(i.P,A([t([1,2,-1],n),1,0])),Q:i.Q},{P:i.P,Q:j(i.Q,A([t([1,3,-2],n),0,1]))},{P:A([1,1,0]),Q:A([1,0,1])},{P:A([1,2,0]),Q:A([1,0,2])}],o=e=>G(M(e.P,W),M(e.Q,W)),s=new Set([o(i)]),c=r(a,n).filter(e=>J(e.P,e.Q).length===0||s.has(o(e))?!1:(s.add(o(e)),!0)),l=r([i,...c.slice(0,3)],n),u=l.indexOf(i),d=e(`<ul class="integral-options">${l.map((e,t)=>`<li><strong>${Q[t]}.</strong> $\\mathbf{v} = ${o(e)}$</li>`).join(``)}</ul>`),f=[{explanation:`In a stable flow of an incompressible fluid, as much fluid leaves any region as enters it, so the flux across every closed curve is $0$. By the Divergence Theorem, $\\iint_D \\operatorname{div}\\mathbf{v}\\,dA = 0$ for every region $D$, which means $\\operatorname{div}\\mathbf{v} = 0$ everywhere. Find $\\operatorname{div}\\mathbf{v} = P_x + Q_y$ for each choice.`,tex:String.raw`\operatorname{div}\mathbf{v} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y}`,lessonSection:B.incompressible},{explanation:`Only ${Q[u]} has divergence $0$ everywhere.`,tex:String.raw`\begin{aligned} ${l.map((e,t)=>String.raw`\text{${Q[t]}:}\ \operatorname{div}\mathbf{v} &= ${M(D(e.P,0),W)} ${Y(M(D(e.Q,1),W))} = ${M(J(e.P,e.Q),W)}`).join(String.raw` \\ `)} \end{aligned}`}];return{problem:{promptHtml:`Which of these could be the velocity field of a stable flow of an incompressible fluid, like water, in the plane?`,givenTex:``,figureHtml:d,answerTex:String.raw`\text{${Q[u]}}`,choices:Q.slice(0,l.length),correctChoice:Q[u],wrongChoiceHint:`That field's divergence isn't 0 everywhere, so some region would gain or lose fluid. Find P_x + Q_y for each choice.`,steps:f},options:l,correct:u}}function He(e){let n=n=>A(...Array.from({length:e()<.5?2:1},()=>{let r=[t([0,1],e),t([0,1],e)];return r[n]=t([1,2],e),[t([1,2,3,-1,-2],e),r[0],r[1]]})),r=t([2,4,5,10],e),a=t([5,10,20],e),o=a/100,{P:s,Q:c,point:l,div:u}=i(()=>{let r=n(0),i=n(1),a=[t([-1,1,2],e),t([-1,1,2],e)];return{P:r,Q:i,point:a,div:k(J(r,i),...a)}},({div:e})=>e===0||Math.abs(e)>8||100+a*e<=0),d=x(100+a*u,100),f=x(r*(100+a*u),100),p=e=>String(Math.round(e.num/e.den*1e4)/1e4),m=[{explanation:`In a short time $\\Delta t$, the flow moves each point $(x, y)$ to about $T_{\\Delta t}(x, y) = (x + \\Delta t\\,P, \\; y + \\Delta t\\,Q)$. Its Jacobian, the stretch factor for areas, is about $1 + \\Delta t\\,\\operatorname{div}\\mathbf{v}$, so a small patch's area gets multiplied by that.`,tex:String.raw`\text{new area} \approx \left(1 + \Delta t\,\operatorname{div}\mathbf{v}\right) \cdot \text{old area}`,lessonSection:B.stretch},{explanation:`Find $\\operatorname{div}\\mathbf{v} = P_x + Q_y$.`,tex:String.raw`\operatorname{div}\mathbf{v} = ${M(D(s,0),W)} ${Y(M(D(c,1),W))}`,lessonSection:B.divergence},{explanation:`At the patch's center, $${K(l)}$:`,tex:String.raw`\operatorname{div}\mathbf{v}${K(l)} = ${u}`},{explanation:`Multiply the area by the stretch factor.${u<0?` The divergence is negative, so the patch shrinks.`:` The divergence is positive, so the patch spreads out.`}`,tex:String.raw`\text{new area} \approx \left(1 + ${o} \cdot ${u<0?`(${u})`:u}\right) \cdot ${r} = ${p(d)} \cdot ${r} = ${p(f)}\text{ cm}^2`}];return{problem:{promptHtml:`A fluid flows in the plane with velocity field $\\mathbf{v}$, in cm/s. A small patch of dye with area $${r}$ cm² is centered at $${K(l)}$. Use the stretch factor of the flow to estimate the patch's area $${o}$ seconds later, in cm².`,givenTex:q(s,c),answerTex:p(f),answerValue:f.num/f.den,steps:m},P:s,Q:c,point:l,area:r,dt:o}}var $=[`P₁ is a source, P₂ is a sink`,`P₁ is a sink, P₂ is a source`,`Both are sources`,`Both are sinks`];function Ue(e){let n=t($,e),r=n===$[0]?[1,-1]:n===$[1]?[-1,1]:n===$[2]?[1,1]:[-1,-1],a=[-1.5,-1,1,1.5],{P:o,Q:s,p1:c,p2:l,d1:u,d2:d}=i(()=>{let[n,r]=[t([-1,0,1],e),t([-1,0,1],e)],[i,o]=t([[0,1],[1,0],[1,1],[0,-1],[-1,0],[1,-1]],e),s=A([n,1,0],[i,2,0]),c=A([r,0,1],[o,0,2]),l=[t(a,e),t(a,e)],u=[t(a,e),t(a,e)],d=J(s,c);return{P:s,Q:c,p1:l,p2:u,d1:k(d,...l),d2:k(d,...u)}},({P:e,Q:t,p1:n,p2:i,d1:a,d2:o})=>Math.sign(a)!==r[0]||Math.sign(o)!==r[1]||Math.abs(a)<1||Math.abs(o)<1||Math.hypot(n[0]-i[0],n[1]-i[1])<1.4||[n,i].some(n=>Math.hypot(k(e,...n),k(t,...n))<.5)),f=(e,t)=>[k(o,e,t),k(s,e,t)],p=e=>e>0?`a source`:`a sink`,m=[{explanation:`From the picture: draw a small box around each point and compare the arrows. At a source, the arrows leaving the box are longer than the ones arriving, so more fluid flows out than in and the net flow is outward. At a sink, the arrows arriving are longer, so the net flow is inward.`,tex:``,lessonSection:B.pictures},Me(o,s,`To check, the field in the picture is $${q(o,s,`\\mathbf{F}`)}$. Find its divergence.`),{explanation:`Evaluate at each point. Positive divergence means a source, negative a sink: $P_1$ is ${p(u)} and $P_2$ is ${p(d)}.`,tex:String.raw`\operatorname{div}\mathbf{F}${K(c)} = ${u}, \qquad \operatorname{div}\mathbf{F}${K(l)} = ${d}`}];return{problem:{promptHtml:`A vector field $\\mathbf{F}$ is shown. Are the points $P_1$ and $P_2$ sources or sinks? Decide from the picture.`,givenTex:``,figureHtml:I({label:`A vector field in the plane with points P1 at ${K(c)} and P2 at ${K(l)} marked.`,field:f,labeledPoints:[{at:c,text:`P₁`,offset:[.2,.2]},{at:l,text:`P₂`,offset:[.2,.2]}],denseArrows:!0}),answerTex:String.raw`\text{${n.replace(/₁/g,`1`).replace(/₂/g,`2`)}}`,choices:[...$],correctChoice:n,wrongChoiceHint:`Look at a small box around each point: if the arrows leaving it are longer than the ones arriving, more flows out, so it's a source.`,steps:m},F:f,points:[c,l]}}var We=[`div F > 0 for y > 0; div F < 0 for y < 0`,`div F > 0 for x < 0; div F < 0 for x > 0`,`div F > 0 for x > 0; div F < 0 for x < 0`,`div F > 0 for y < 0; div F < 0 for y > 0`],Ge=[`div F > 0 for y > −x; div F < 0 for y < −x`,`div F > 0 for y > x; div F < 0 for y < x`,`div F > 0 for y < x; div F < 0 for y > x`,`div F > 0 for y < −x; div F < 0 for y > −x`];function Ke(e){let n=t([`y`,`x`,`diagonal`],e),r,a,o,s,c,l,u;if(n===`diagonal`){let n=t([2,4],e),[i,d]=[t([1,-1],e),t([1,-1],e)];r=A([i,n,0]),a=A([d,0,n]),s=Ge;let f=i===d?i>0?0:3:i>0?2:1;o=Ge[f],c=[[1,1],[-1,1],[1,-1],[-1,-1]][f],l=[-c[0],-c[1]];let p=n===2?``:`^3`,m=i===d?`x${p} + y${p}`:`x${p} - y${p}`;u=`$\\operatorname{div}\\mathbf{F}$ is a ${i>0?`positive`:`negative`} multiple of $${m}$${n===4?` (and $x^3$ has the same sign as $x$)`:``}, and $${m} > 0$ exactly when $${i===d?`y > -x`:`y < x`}$.`}else{let{c1:d,c2:f,k:p}=i(()=>{let r=t([1,2,-1],e),i=t([1,-1,2],e);return{c1:r,c2:i,k:n===`y`?r+2*i:2*r+i}},({k:e})=>e===0),m=e()<.5?[t([[1,0,1],[-1,0,2],[2,0,0]],e)]:[],h=e()<.5?[t([[1,1,0],[-1,2,0],[1,0,0]],e)]:[];r=A(n===`y`?[d,1,1]:[d,2,0],...m),a=A(n===`y`?[f,0,2]:[f,1,1],...h),s=We,o=We[n===`y`?p>0?0:3:p>0?2:1];let g=n===`y`?`y`:`x`;c=n===`y`?[.5,Math.sign(p)]:[Math.sign(p),.5],l=n===`y`?[.5,-Math.sign(p)]:[-Math.sign(p),.5],u=`$\\operatorname{div}\\mathbf{F} = ${p===1?``:p===-1?`-`:p}${g}$ has the sign of $${p>0?g:`-${g}`}$.`}let d=(e,t)=>[k(r,e,t),k(a,e,t)],f=[{explanation:`From the plot: where the arrows get longer in the direction they point, more fluid leaves a small box than enters, so $\\operatorname{div}\\mathbf{F} > 0$; where they get shorter, $\\operatorname{div}\\mathbf{F} < 0$.`,tex:``,lessonSection:B.pictures},Me(r,a,`To check, find $\\operatorname{div}\\mathbf{F}$.`),{explanation:`${u} So: ${o}.`,tex:``}];return{problem:{promptHtml:`A vector field $\\mathbf{F}$ and its plot are shown. Use the plot to guess where $\\operatorname{div}\\mathbf{F} > 0$ and where $\\operatorname{div}\\mathbf{F} < 0$, then calculate $\\operatorname{div}\\mathbf{F}$ to check your guess.`,givenTex:q(r,a,String.raw`\mathbf{F}`),figureHtml:I({label:`A plot of the vector field F.`,field:d,denseArrows:!0}),answerTex:String.raw`\text{${o.replace(/−/g,`-`)}}`,choices:[...s],correctChoice:o,wrongChoiceHint:`Compute div F = P_x + Q_y and find which side of the line it's positive on.`,steps:f},P:r,Q:a,positiveAt:c,negativeAt:l}}var qe=[{build:Pe}],Je=[{build:Ie},{build:ze}],Ye=[{build:Ve}],Xe=[{build:He}],Ze=[{build:Ue}],Qe=[{build:Ke}],$e=[a(`constant-segment`,`Flux of a constant field across a segment`,qe),a(`curve`,`Flux across a curve, directly`,Je),a(`two-ways`,`Flux directly and with the Divergence Theorem`,Ee),a(`flux-form`,`Flux with the Divergence Theorem`,De),a(`flow-rate`,`Fluid flowing out of a region`,Oe),a(`incompressible`,`Which field could be an incompressible flow?`,Ye),a(`divergence`,`Divergence at a point`,oe),a(`stretch`,`A patch's area a moment later (stretch factor)`,Xe),a(`picture`,`Divergence and curl from a picture`,ie),a(`flux-circle`,`Sign of the flux out of a circle drawn on a field`,je),a(`div-not-constant`,`Which plot's divergence isn't constant?`,[se]),a(`sources-sinks`,`Sources and sinks from a picture`,Ze),a(`sign-region`,`Where div F is positive or negative`,Qe)];function et(e){return t($e,e).generate(e)}var tt={...n(`flux-divergence`),lessonHtml:xe,techniques:[s,o,c],generateProblem:et,problemTypes:$e};export{tt as fluxTopic};
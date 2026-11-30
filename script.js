
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// Load the saved theme when the page opens
const savedTheme = localStorage.getItem("structura-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update the toggle icon and labels
function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
        themeToggle.setAttribute("title", "Switch to light mode");
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        themeToggle.setAttribute("title", "Switch to dark mode");
    }
}

// Set the correct icon on page load
updateThemeButton();

// Toggle and save the selected theme
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "structura-theme",
        isDarkMode ? "dark" : "light"
    );

    updateThemeButton();
});
// =============================
// LIBRARY VIEW TOGGLE
// =============================

const topicContainer = document.getElementById("topic-container");
const listViewBtn = document.getElementById("list-view-btn");
const gridViewBtn = document.getElementById("grid-view-btn");

if (topicContainer && listViewBtn && gridViewBtn) {

    // Switch to List View
    listViewBtn.addEventListener("click", function () {
        topicContainer.classList.remove("grid-view");

        listViewBtn.classList.add("active");
        gridViewBtn.classList.remove("active");
    });

    // Switch to Grid View
    gridViewBtn.addEventListener("click", function () {
        topicContainer.classList.add("grid-view");

        gridViewBtn.classList.add("active");
        listViewBtn.classList.remove("active");
    });
}


// =============================
// LIBRARY TOPIC SEARCH
// =============================

const topicSearch = document.querySelector(".library-search input");

if (topicSearch && topicContainer) {

    topicSearch.addEventListener("input", function () {

        const searchValue = topicSearch.value.toLowerCase().trim();
        const topics = topicContainer.querySelectorAll(".topic-item");

        topics.forEach(function (topic) {

            const topicText = topic.textContent.toLowerCase();

            if (topicText.includes(searchValue)) {
                topic.style.display = "";
            } else {
                topic.style.display = "none";
            }

        });

    });

}
// ==========================================
// STRUCTURA - TOPIC PAGE SYSTEM
// ==========================================

const topicData = {
    1: {
        title: "Introduction to Structural Engineering",
        description: "Explore the basic structural systems, load types, and the role of structural engineering in designing safe and functional structures.",
        sections: [
            {
                id: "structures",
                title: "Structures",
                content: `
                    <div class="lesson-subsection">
                        <h4>What is a Structure?</h4>
                        <p>A <strong>structure</strong> is a system of connected parts used to support a load. Structural members work together to transfer loads safely through the structure and toward its supports.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Classification of Structural Members</h4>
                        <div class="concept-grid">
                            <div class="concept-card"><h5>Tie Rods</h5><p>Slender members subjected to tension. They are often used for bracing.</p></div>
                            <div class="concept-card"><h5>Beams</h5><p>Members designed primarily to resist bending moment. They may be pin- or fixed-supported and can be made of steel plate girders, reinforced concrete, or laminated wood.</p></div>
                            <div class="concept-card"><h5>Columns</h5><p>Members that resist axial compressive force. A column that also resists bending is called a <strong>beam-column</strong>.</p></div>
                        </div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Beam Types</h4>
                        <p>Beam support conditions influence how a member responds to loads and how it is analyzed.</p>
                        <figure class="lesson-figure"><img src="images/beam-types.png" alt="Illustration of simply supported, fixed-supported, cantilevered, and continuous beams"><figcaption>Common beam support types.</figcaption></figure>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Tie Rods</h4>
                        <p>Tie rods are slender tension members commonly used to provide bracing. Common tie rod forms include rods, bars, angles, and channels.</p>
                        <figure class="lesson-figure figure-small"><img src="images/tie-rods.png" alt="Illustration of a tie rod and typical rod, bar, angle, and channel cross sections"><figcaption>Typical tie rod forms and cross-sections.</figcaption></figure>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Types of Structures</h4>
                        <div class="concept-list">
                            <div><strong>Trusses</strong><p>Consist of slender elements, usually arranged in triangular fashion.</p></div>
                            <div><strong>Cables</strong><p>Flexible members that carry loads in tension.</p></div>
                            <div><strong>Arches</strong><p>Resist loads primarily through compression and have a curvature opposite to that of a cable.</p></div>
                            <div><strong>Frames</strong><p>Commonly used in buildings and composed of beams and columns connected by pins or fixed joints.</p></div>
                        </div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Categories of Structures</h4>
                        <div class="concept-list">
                            <div><strong>Tension Structures</strong><p>Structures subjected to pure tension under external loads.</p></div>
                            <div><strong>Compression Structures</strong><p>Structures subjected mainly to compressive forces under external loads.</p></div>
                            <div><strong>Shear Structures</strong><p>Develop mainly in-plane shear with relatively small bending stresses under external loads.</p></div>
                            <div><strong>Bending Structures</strong><p>Members subjected to bending or flexure.</p></div>
                            <div><strong>Trusses</strong><p>Assemblies of straight members connected at their ends by hinged connections to form a stable configuration. Members carry tension or compression.</p></div>
                        </div>
                    </div>`
            },
            {
                id: "loads",
                title: "Loads",
                content: `
                    <div class="lesson-subsection">
                        <h4>Dead Loads</h4>
                        <p>Dead loads consist of the weights of structural members and other objects permanently attached to the structure.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Live Loads</h4>
                        <p>Live loads vary in magnitude and location. They may result from temporary objects placed on a structure, moving vehicles, or natural forces.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Reduced Live Load</h4>
                        <p>Some building codes allow a reduction in uniform live load for members supporting large floor areas, since the full prescribed load is unlikely to act simultaneously over the entire area. ASCE 7-10 allows this reduction for a member with an influence area (K<sub>LL</sub>A<sub>T</sub>) of 400 ft² (37.2 m²) or more, using the following equations.</p>
                        <div class="formula-card"><span class="formula-label">FPS UNITS</span><div class="formula">L = L<sub>0</sub> (0.25 + <span class="fraction"><span>15</span><span>√(K<sub>LL</sub>A<sub>T</sub>)</span></span>)</div></div>
                        <div class="formula-card"><span class="formula-label">SI UNITS</span><div class="formula">L = L<sub>0</sub> (0.25 + <span class="fraction"><span>4.57</span><span>√(K<sub>LL</sub>A<sub>T</sub>)</span></span>)</div></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>L</strong> — reduced design live load per ft² or m² of area supported by the member</li><li><strong>L<sub>0</sub></strong> — unreduced design live load per ft² or m² of area supported by the member</li><li><strong>K<sub>LL</sub></strong> — live load element factor (4 for interior columns)</li><li><strong>A<sub>T</sub></strong> — tributary area, in ft² or m²</li></ul></div>
                        <aside class="note-card"><strong>Limitations</strong><ul><li>Not less than 50% of L<sub>0</sub> for members supporting one floor.</li><li>Not less than 40% of L<sub>0</sub> for members supporting more than one floor.</li><li>No reduction for loads above 100 lb/ft² (4.79 kN/m²), public assembly areas, garages, or roofs.</li></ul></aside>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Wind Loads</h4>
                        <p>Wind loads are represented through velocity pressure, which depends on wind speed and factors related to height, terrain, topography, and wind direction.</p>
                        <div class="formula-card"><span class="formula-label">FPS UNITS</span><div class="formula">q<sub>z</sub> = 0.00256 K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V<sup>2</sup></div><small>Velocity pressure, lb/ft²</small></div>
                        <div class="formula-card"><span class="formula-label">SI UNITS</span><div class="formula">q<sub>z</sub> = 0.613 K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V<sup>2</sup></div><small>Velocity pressure, N/m²</small></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>V</strong> — velocity in mi/h (m/s) of a 3-second gust of wind measured 33 ft (10 m) above the ground; values depend on the structure category and come from a wind map. U.S. interior examples: 105 mi/h (47 m/s) for low-risk agricultural or storage buildings, and 120 mi/h (54 m/s) for hospitals, whose failure would cause substantial loss of life</li><li><strong>K<sub>z</sub></strong> — velocity-pressure exposure coefficient; depends on height and ground terrain (Table 1.5 is for open terrain with scattered low-lying obstructions)</li><li><strong>K<sub>zt</sub></strong> — factor for wind speed increases due to hills and escarpments (K<sub>zt</sub> = 1.0 for flat ground)</li><li><strong>K<sub>d</sub></strong> — wind direction factor, used only when the structure is subjected to combinations of loads (K<sub>d</sub> = 1.0 for wind acting alone)</li></ul></div>
                        <figure class="lesson-figure figure-table"><img src="images/velocity-pressure-table.png" alt="Table of velocity pressure exposure coefficient values for terrain with low-lying obstructions"><figcaption>Velocity pressure exposure coefficient K<sub>z</sub>.</figcaption></figure>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Design Wind Pressure for Enclosed Buildings</h4>
                        <p>For enclosed buildings, external surface pressure and internal pressure are combined to determine the design pressure on a surface.</p>
                        <div class="formula-card"><span class="formula-label">DESIGN WIND PRESSURE</span><div class="formula">p = qGC<sub>p</sub> − q<sub>h</sub>(GC<sub>pi</sub>)</div></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>q</strong> — q = q<sub>z</sub> for the windward wall at height z above the ground; q = q<sub>h</sub> for the leeward walls, side walls, and roof</li><li><strong>q<sub>h</sub></strong> — velocity pressure at z = h, the mean height of the roof</li><li><strong>G</strong> — wind-gust effect factor, which depends on exposure (0.85 for a rigid structure)</li><li><strong>C<sub>p</sub></strong> — wall or roof pressure coefficient taken from a table (the values shown are for the walls and a roof pitch of θ = 10°)</li><li><strong>GC<sub>pi</sub></strong> — internal pressure coefficient, which depends on the type of openings; ±0.18 for fully enclosed buildings (positive pressure or suction can occur inside)</li></ul></div>
                        <aside class="note-card"><strong>Pressure Distribution</strong><p>Pressure varies with height on the windward side, but is assumed constant on the other sides and on the roof. Negative values indicate pressure acting away from the surface.</p></aside>
                        <figure class="lesson-figure figure-table"><img src="images/roof-pressure-coefficients.png" alt="Original compilation table of roof pressure coefficients"><figcaption>Roof pressure coefficients.</figcaption></figure>
                        <figure class="lesson-figure figure-table"><img src="images/wall-pressure-coefficients.png" alt="Original compilation table of wall pressure coefficients"><figcaption>Wall pressure coefficients.</figcaption></figure>
                    </div>`
            },
            {
                id: "structural-design",
                title: "Structural Design",
                content: `
                    <div class="lesson-subsection">
                        <h4>Structural Engineering</h4>
                        <p>Structural engineering is the science and art of planning, designing, and constructing safe and economical structures that serve their intended purposes.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Structural Analysis</h4>
                        <p>Structural analysis is an integral part of structural engineering. Its function is to predict the performance of a proposed structure.</p>
                    </div>
                    <div class="lesson-subsection"><h4>Load Combinations (NSCP 2015)</h4><p>Structures and all their portions shall resist the most critical effects of these load combinations.</p><figure class="lesson-figure"><img src="images/asd-load-combinations.png" alt="NSCP 2015 Section 203.4 allowable stress design load combinations, equations 203-8 to 203-12"><figcaption>NSCP 2015 Section 203.4: Allowable Stress / Allowable Strength Design (ASD).</figcaption></figure><figure class="lesson-figure"><img src="images/lrfd-load-combinations.png" alt="NSCP 2015 Section 203.3 load and resistance factor design combinations, equations 203-1 to 203-7"><figcaption>NSCP 2015 Section 203.3: Strength Design / Load and Resistance Factor Design (LRFD).</figcaption></figure></div>`
            },
            {
                id: "formula-summary",
                title: "Formula Summary",
                content: `
                    <div class="summary-group"><h4>Reduced Live Load</h4><div class="formula-card"><span class="formula-label">FPS</span><div class="formula">L = L<sub>0</sub> (0.25 + <span class="fraction"><span>15</span><span>√(K<sub>LL</sub>A<sub>T</sub>)</span></span>)</div></div><div class="formula-card"><span class="formula-label">SI</span><div class="formula">L = L<sub>0</sub> (0.25 + <span class="fraction"><span>4.57</span><span>√(K<sub>LL</sub>A<sub>T</sub>)</span></span>)</div></div></div>
                    <div class="summary-group"><h4>Wind Velocity Pressure</h4><div class="formula-card"><span class="formula-label">FPS</span><div class="formula">q<sub>z</sub> = 0.00256 K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V<sup>2</sup></div></div><div class="formula-card"><span class="formula-label">SI</span><div class="formula">q<sub>z</sub> = 0.613 K<sub>z</sub>K<sub>zt</sub>K<sub>d</sub>V<sup>2</sup></div></div></div>
                    <div class="summary-group"><h4>Enclosed Building Design Wind Pressure</h4><div class="formula-card"><div class="formula">p = qGC<sub>p</sub> − q<sub>h</sub>(GC<sub>pi</sub>)</div></div></div>
                    <div class="summary-group"><h4>Load Combinations (NSCP 2015)</h4><figure class="lesson-figure"><img src="images/asd-load-combinations.png" alt="NSCP 2015 Section 203.4 allowable stress design load combinations, equations 203-8 to 203-12"><figcaption>NSCP 2015 Section 203.4: Allowable Stress / Allowable Strength Design (ASD).</figcaption></figure><figure class="lesson-figure"><img src="images/lrfd-load-combinations.png" alt="NSCP 2015 Section 203.3 load and resistance factor design combinations, equations 203-1 to 203-7"><figcaption>NSCP 2015 Section 203.3: Strength Design / Load and Resistance Factor Design (LRFD).</figcaption></figure></div>
                    <p class="summary-note">Symbols and applicable limits are defined in the corresponding sections above. Use the governing code and project requirements when applying these expressions.</p>`
            }
        ]
    },
    2: {
        title: "Analysis of Statically Determinate Structures",
        description: "Understand how structures are modeled for analysis, how loads travel through structural systems, and how equilibrium, determinacy, and stability govern structural behavior.",
        sections: [
            {
                id: "idealized-structures",
                title: "Idealized Structures",
                content: `
                    <div class="lesson-subsection">
                        <h4>Structural Idealization</h4>
                        <p>Structural idealization is the process of representing an actual structure with a simplified analytical model. The model focuses on the features that control structural behavior, making it possible to analyze forces, reactions, and displacements.</p>
                        <div class="concept-grid">
                            <div class="concept-card"><h5>Members</h5><p>Structural elements are represented by lines along their centerlines, with idealized geometry and properties.</p></div>
                            <div class="concept-card"><h5>Supports</h5><p>Support conditions are modeled as rollers, pins, or fixed supports to represent the restraint provided by the structure.</p></div>
                            <div class="concept-card"><h5>Connections</h5><p>Joints are idealized as either pinned or rigid, depending on whether rotation is permitted or restrained.</p></div>
                        </div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Support Idealization</h4>
                        <div class="concept-grid">
                            <div class="concept-card"><h5>Roller Support</h5><p>Restrains translation in one direction while allowing movement along the supporting surface and rotation.</p><div class="support-symbol"><span class="support-beam"></span><span class="roller-dots">○ ○</span><span class="support-ground"></span><span class="support-label">One reaction</span></div></div>
                            <div class="concept-card"><h5>Pin Support</h5><p>Restrains translation in two directions while allowing rotation. It provides two reaction components.</p><div class="support-symbol"><span class="support-beam"></span><span class="support-triangle"></span><span class="support-ground"></span><span class="support-label">Two reactions</span></div></div>
                            <div class="concept-card"><h5>Fixed Support</h5><p>Restrains translation and rotation at the support, providing horizontal, vertical, and moment reactions in a planar structure.</p><div class="support-symbol"><span class="support-beam"></span><span class="support-wall"></span><span class="support-label">Three reactions</span></div></div>
                        </div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Actual Structure and Idealized Model</h4>
                        <p>Actual members and connections may have complex shapes and behavior. For analysis, the member geometry and support conditions are simplified while retaining the essential response of the system.</p>
                        <figure class="lesson-figure"><img src="images/idealized-beam.png" alt="Illustration comparing an actual beam with its idealized beam model"><figcaption>Actual beam represented by an idealized analytical model.</figcaption></figure>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Common Structural Idealizations</h4>
                        <div class="concept-list">
                            <div><strong>Beam</strong><p>A member modeled primarily to resist transverse loads through bending and shear.</p></div>
                            <div><strong>Truss</strong><p>A system of straight members connected at joints and idealized to carry axial forces.</p></div>
                            <div><strong>Frame</strong><p>A connected system of beams and columns that can resist axial forces, shear, and bending moments.</p></div>
                        </div>
                    </div>`
            },
            {
                id: "load-path",
                title: "Load Path",
                content: `
                    <div class="lesson-subsection">
                        <h4>What is a Load Path?</h4>
                        <p>A <strong>load path</strong> is the continuous route through which applied loads are transferred from their point of origin through structural members and connections to the foundation and supporting ground. Every structural system must provide a complete and reliable load path.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Typical Vertical Load Path</h4>
                        <div class="load-path-flow">
                            <div class="load-path-node">Floor Slab <small>receives floor loads</small></div><div class="load-path-arrow">↓</div>
                            <div class="load-path-node">Beams <small>collect slab loads</small></div><div class="load-path-arrow">↓</div>
                            <div class="load-path-node">Girders <small>support beam reactions</small></div><div class="load-path-arrow">↓</div>
                            <div class="load-path-node">Columns / Walls <small>transfer forces downward</small></div><div class="load-path-arrow">↓</div>
                            <div class="load-path-node">Foundation <small>distributes loads to soil</small></div><div class="load-path-arrow">↓</div>
                            <div class="load-path-node load-path-end">Supporting Ground</div>
                        </div>
                        <p class="figure-caption">Typical load transfer sequence in a building. Actual load paths depend on the structural system and layout.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Types of Vertical Loads</h4>
                        <div class="concept-grid">
                            <div class="concept-card"><h5>Dead Load</h5><p>Permanent weight of structural components, including slabs, beams, columns, walls, and other fixed construction elements.</p></div>
                            <div class="concept-card"><h5>Self-Weight</h5><p>The weight of the structural member itself.</p></div>
                            <div class="concept-card"><h5>Superimposed Dead Load</h5><p>Permanent or semi-permanent loads from nonstructural elements such as partitions, finishes, ceiling systems, waterproofing, fixtures, and ducts.</p></div>
                            <div class="concept-card"><h5>Live Load</h5><p>Loads that may vary with time, including occupancy, movable furniture, and other temporary items.</p></div>
                        </div>
                        <div class="formula-card"><span class="formula-label">SERVICE LOAD</span><div class="formula formula-words">Service Load = Self-Weight + Superimposed Dead Load</div></div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Tributary Load Distribution from Slabs</h4>
                        <p>Tributary areas represent the portion of a slab or floor that contributes load to a supporting member. Slab load distribution depends on slab geometry and support arrangement. For common idealized patterns, slab loads are converted into equivalent beam line loads.</p>
                        <div class="formula-card"><span class="formula-label">ONE-WAY SLAB</span><div class="formula">W<sub>u</sub> = q<sub>u</sub>(S<sub>1</sub>/2 + S<sub>2</sub>/2)</div><small>Equivalent line load carried by the supporting beam</small></div>
                        <div class="formula-card"><span class="formula-label">TWO-WAY SLAB · TRIANGULAR AREA</span><div class="formula">W<sub>u</sub> = qs/3</div></div>
                        <div class="formula-card"><span class="formula-label">TWO-WAY SLAB · TRAPEZOIDAL AREA</span><div class="formula">W<sub>u</sub> = (qs/3)((3 − m<sup>2</sup>)/2)</div><small>m = s/L</small></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>W<sub>u</sub></strong> — equivalent uniform line load on the supporting member</li><li><strong>q<sub>u</sub> or q</strong> — slab load intensity</li><li><strong>S<sub>1</sub>, S<sub>2</sub>, s</strong> — tributary dimensions used in the distribution model</li><li><strong>L</strong> — longer slab span used in the two-way distribution ratio</li><li><strong>m</strong> — ratio of shorter dimension to longer dimension, s/L</li></ul></div>
                        <aside class="note-card"><strong>Load Distribution</strong><p>Use the appropriate slab distribution model and member geometry. These expressions are idealized load conversions and should not be treated as a substitute for the governing design provisions.</p></aside>
                    </div>`
            },
            {
                id: "superposition",
                title: "Principle of Superposition",
                content: `
                    <div class="lesson-subsection">
                        <h4>Definition</h4>
                        <p>The <strong>principle of superposition</strong> states that the total response of a structure to several loads can be determined by adding the responses produced by each load acting separately, provided the structure behaves linearly and the assumptions for linear analysis are satisfied. In short, loads or displacements can be added together if the material is linear elastic and only small displacements occur.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Limitations</h4>
                        <p>Superposition does not generally apply when material behavior is nonlinear, deformations are large, support conditions change, or the response depends on loading history. Load effects must be combined consistently using the same sign convention and reference locations.</p>
                    </div>`
            },
            {
                id: "determinacy-stability",
                title: "Determinacy and Stability",
                content: `
                    <div class="lesson-subsection">
                        <h4>Equilibrium</h4>
                        <p>Equilibrium requires the resultant force and moment acting on a structure to be zero. In planar analysis, the independent equilibrium equations are:</p>
                        <div class="formula-card"><span class="formula-label">2D EQUILIBRIUM</span><div class="formula">ΣF<sub>x</sub> = 0 &nbsp; · &nbsp; ΣF<sub>y</sub> = 0 &nbsp; · &nbsp; ΣM = 0</div></div>
                        <p>These equations are applied to the entire structure or to an isolated member or portion of the structure using its free-body diagram. To analyze a statically determinate structure, disassemble it, draw the free-body diagrams of all members, then apply the equilibrium equations to each member.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Static Determinacy</h4>
                        <p>A structure is <strong>statically determinate</strong> when all unknown support reactions and internal forces can be found using equilibrium equations alone. A structure is <strong>statically indeterminate</strong> when additional compatibility conditions and deformation relationships are needed.</p>
                        <div class="concept-grid"><div class="concept-card"><h5>Determinate</h5><p>Unknown forces can be solved from equilibrium equations.</p></div><div class="concept-card"><h5>Indeterminate</h5><p>More unknown forces exist than can be solved from equilibrium alone; compatibility and force-deformation relations are also required.</p></div></div>
                        <div class="formula-card"><span class="formula-label">PLANAR TRUSS DETERMINACY</span><div class="formula">m + r = 2j</div><small>Common count for a simple truss: determinate and stable when the geometric conditions are satisfied</small></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>m</strong> — number of members</li><li><strong>r</strong> — number of external support reactions</li><li><strong>j</strong> — number of joints</li></ul></div>
                    </div>
                    <div class="lesson-subsection"><h4>Determinacy Using r and n</h4><div class="formula-card"><span class="formula-label">STATICALLY DETERMINATE</span><div class="formula">r = 3n</div></div><div class="formula-card"><span class="formula-label">STATICALLY INDETERMINATE</span><div class="formula">r &gt; 3n</div></div><div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>r</strong> — number of reactions (external + internal)</li><li><strong>n</strong> — number of members if cut</li></ul></div><aside class="note-card"><strong>Degree of Indeterminacy</strong><p>The number of additional equations required for the solution is the degree of indeterminacy.</p></aside></div>
                    <div class="lesson-subsection">
                        <h4>Structural Stability</h4>
                        <p>A structure is <strong>stable</strong> when its supports and members restrain movement sufficiently to maintain its intended shape under loading. An unstable structure may move as a mechanism or undergo uncontrolled displacement.</p>
                        <aside class="note-card"><strong>Stability Rules</strong><ul><li>Fewer reactions than equations of equilibrium means the structure is unstable (partially constrained).</li><li>Improper constraints also cause instability: reaction lines of action that are concurrent at a point or parallel to one another.</li><li>A stable structure may be either determinate or indeterminate.</li></ul></aside>
                        <div class="concept-grid"><div class="concept-card"><h5>Stable</h5><p>Provides sufficient and properly arranged restraints to resist applied loads.</p></div><div class="concept-card"><h5>Unstable</h5><p>Has insufficient or improperly arranged restraints and can move without developing adequate resistance.</p></div></div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>External Stability</h4>
                        <p>External stability depends on the arrangement of support reactions and the ability of the supports to restrain rigid-body motion.</p>
                        <aside class="note-card"><strong>Conditions for Stable Structures</strong><ol><li>The number of unknowns (external + internal) must be greater than or equal to the number of equilibrium conditions.</li><li>External reactions must not be parallel to each other.</li><li>External reactions must not be concurrent.</li></ol></aside>
                        <div class="concept-list"><div><strong>Reaction directions</strong><p>Reaction lines should not all be parallel.</p></div><div><strong>Reaction locations</strong><p>Reaction lines should not all pass through a single point in a planar system.</p></div><div><strong>Restraint</strong><p>Enough independent restraints must be present to prevent translation and rotation.</p></div></div>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Internal Stability</h4>
                        <p>Internal stability is the ability of the arrangement of members and joints to maintain its shape and remain a rigid body after all external supports are removed. An internally unstable structure cannot keep its shape and may undergo large displacements. Member arrangement, joint conditions, and geometry determine whether the system forms a rigid configuration or a mechanism.</p>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Structural Count Relations</h4>
                        <div class="formula-card"><span class="formula-label">BEAMS</span><div class="formula">R − 3 − S</div><small>Count expression; zero indicates determinate when the beam is stable</small></div>
                        <div class="formula-card"><span class="formula-label">TRUSSES</span><div class="formula">M + R − 2J</div><small>Count expression; zero indicates determinate when the truss is stable</small></div>
                        <div class="formula-card"><span class="formula-label">FRAMES</span><div class="formula">3M + R − (3J + S)</div><small>Count expression for planar frames</small></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>R</strong> — number of support reactions</li><li><strong>S</strong> — number of releases, hinges, or internal supports</li><li><strong>M</strong> — number of members</li><li><strong>J</strong> — number of joints</li></ul></div>
                        <aside class="note-card"><strong>Important</strong><p>Count relations are preliminary checks only. They do not establish stability or determinacy by themselves; geometry, reaction arrangement, member layout, and connection conditions must also be examined.</p></aside>
                    </div>
                    <div class="lesson-subsection">
                        <h4>Number of Releases</h4>
                        <div class="concept-list"><div><strong>Internal Hinge</strong><p>One release.</p></div><div><strong>Internal Roller</strong><p>Two releases.</p></div><div><strong>Internal Fixed Connection</strong><p>No release.</p></div><div><strong>Slider</strong><p>One release.</p></div></div>
                    </div>
                    <div class="lesson-subsection"><h4>Techniques: Beams</h4><div class="formula-card"><span class="formula-label">STATICALLY DETERMINATE</span><div class="formula">r = 3n</div></div><div class="formula-card"><span class="formula-label">STATICALLY INDETERMINATE</span><div class="formula">r &gt; 3n</div></div><div class="formula-card"><span class="formula-label">UNSTABLE</span><div class="formula">r &lt; 3n</div></div><div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>r</strong> — number of reactions (external + internal)</li><li><strong>n</strong> — number of members if cut</li></ul></div></div><div class="lesson-subsection"><h4>Techniques: Frames</h4><div class="formula-card"><div class="formula">3N<sub>LOOP</sub> − S</div></div></div><div class="lesson-subsection"><h4>Techniques: Trusses</h4><div class="formula-card"><span class="formula-label">STATICALLY DETERMINATE</span><div class="formula">m + r = 2j</div></div><div class="formula-card"><span class="formula-label">STATICALLY INDETERMINATE</span><div class="formula">m + r &gt; 2j</div></div><div class="formula-card"><span class="formula-label">UNSTABLE</span><div class="formula">m + r &lt; 2j</div></div></div>`
            },
            {
                id: "formula-summary",
                title: "Formula Summary",
                content: `
                    <div class="summary-group"><h4>Equilibrium of a Planar Structure</h4><div class="formula-card"><div class="formula">ΣF<sub>x</sub> = 0</div></div><div class="formula-card"><div class="formula">ΣF<sub>y</sub> = 0</div></div><div class="formula-card"><div class="formula">ΣM = 0</div></div></div>
                    <div class="summary-group"><h4>Service Load</h4><div class="formula-card"><div class="formula formula-words">Service Load = Self-Weight + Superimposed Dead Load</div></div></div>
                    <div class="summary-group"><h4>Tributary Load Conversion</h4><div class="formula-card"><span class="formula-label">ONE-WAY SLAB</span><div class="formula">W<sub>u</sub> = q<sub>u</sub>(S<sub>1</sub>/2 + S<sub>2</sub>/2)</div></div><div class="formula-card"><span class="formula-label">TWO-WAY SLAB · TRIANGULAR</span><div class="formula">W<sub>u</sub> = qs/3</div></div><div class="formula-card"><span class="formula-label">TWO-WAY SLAB · TRAPEZOIDAL</span><div class="formula">W<sub>u</sub> = (qs/3)((3 − m<sup>2</sup>)/2), &nbsp; m = s/L</div></div></div>
                    <div class="summary-group"><h4>Determinacy Count Relations</h4><div class="formula-card"><span class="formula-label">BEAMS</span><div class="formula">R − 3 − S</div></div><div class="formula-card"><span class="formula-label">TRUSSES</span><div class="formula">M + R − 2J</div></div><div class="formula-card"><span class="formula-label">FRAMES</span><div class="formula">3M + R − (3J + S)</div></div></div>
                    <div class="summary-group"><h4>Simple Planar Truss Count</h4><div class="formula-card"><div class="formula">m + r = 2j</div></div></div>
                    <div class="summary-group"><h4>Beam Technique</h4><div class="formula-card"><span class="formula-label">STATICALLY DETERMINATE</span><div class="formula">r = 3n</div></div><div class="formula-card"><span class="formula-label">STATICALLY INDETERMINATE</span><div class="formula">r &gt; 3n</div></div><div class="formula-card"><span class="formula-label">UNSTABLE</span><div class="formula">r &lt; 3n</div></div></div><div class="summary-group"><h4>Frame Technique</h4><div class="formula-card"><div class="formula">3N<sub>LOOP</sub> − S</div></div></div><div class="summary-group"><h4>Truss Technique</h4><div class="formula-card"><span class="formula-label">STATICALLY INDETERMINATE</span><div class="formula">m + r &gt; 2j</div></div><div class="formula-card"><span class="formula-label">UNSTABLE</span><div class="formula">m + r &lt; 2j</div></div></div>
                    <p class="summary-note">Formula symbols and assumptions are explained in their respective sections. Use these relations with appropriate stability and geometry checks.</p>`
            }
        ]
    },
    3: {
        title: "Analysis of Statically Determinate Trusses",
        description: "Explore truss behavior, member forces, and the methods used in truss analysis.",
        sections: [
            {
                id: "truss-basics",
                title: "Truss Fundamentals",
                content: `
                    <div class="lesson-subsection"><h4>What is a Truss?</h4><p>A <strong>truss</strong> is composed of slender members joined at their end points to form a series of triangles.</p></div>
                    <div class="lesson-subsection"><h4>Analysis Assumptions</h4><p>Members are assumed to be pin connected, and loads are applied at the joints. Each member is therefore in either <strong>tension</strong> or <strong>compression</strong>.</p><figure class="lesson-figure"><img src="images/truss-member-forces.png" alt="Truss member (a) in tension with forces T pulling outward and (b) in compression with forces C pushing inward"><figcaption>(a) Tension and (b) compression.</figcaption></figure></div>`
            },
            {
                id: "truss-classification",
                title: "Classification of Trusses",
                content: `
                    <div class="lesson-subsection"><h4>Simple Trusses</h4><p>Formed by starting with a triangular element, then connecting two more members and a joint to form a second triangle, and so on.</p><figure class="lesson-figure"><img src="images/simple-truss.png" alt="Simple truss with joints A to F"><figcaption>Simple truss.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Compound Trusses</h4><p>Formed by connecting two or more simple trusses using a common joint and/or an additional member.</p><figure class="lesson-figure"><img src="images/compound-truss.png" alt="Compound truss made of two simple trusses"><figcaption>Compound truss made of simple trusses.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Complex Trusses</h4><p>Trusses that cannot be classified as either simple or compound.</p><figure class="lesson-figure figure-small"><img src="images/complex-truss.png" alt="Complex truss with crossing members"><figcaption>Complex truss.</figcaption></figure></div>`
            },
            {
                id: "truss-analysis",
                title: "Methods of Analysis",
                content: `
                    <div class="lesson-subsection"><h4>Method of Joints</h4><p>Used for planar trusses. Select each joint in sequence, having at most one known force and at least two unknowns. Draw the joint’s free-body diagram, then write and solve two force equations of equilibrium for the unknown member forces.</p></div>
                    <div class="lesson-subsection"><h4>Method of Sections</h4><p>Pass a section through the truss and draw the free-body diagram of one of the cut parts. Find the cut member forces using the three equations of equilibrium. A single unknown can normally be found by summing moments about a point that eliminates the other two forces.</p></div>
                    <div class="lesson-subsection"><h4>Compound and Complex Trusses</h4><p>These can also be analyzed by the method of joints and the method of sections. The <strong>method of substitute members</strong> can give a direct solution for the force in a particular member of a complex truss.</p></div>`
            },
            {
                id: "zero-force-members",
                title: "Zero-Force Members",
                content: `
                    <div class="lesson-subsection"><h4>What are Zero-Force Members?</h4><p>Members that support no loading. They may still be needed for stability during construction and to provide support if the loading changes. They can generally be found by inspecting the joints.</p></div>
                    <div class="lesson-subsection"><h4>Two Cases</h4><div class="concept-grid"><div class="concept-card"><h5>Case 1</h5><p>If only two non-collinear members form a joint and no external load or support reaction acts on it, <strong>both members</strong> are zero-force members.</p></div><div class="concept-card"><h5>Case 2</h5><p>If three members form a joint, two of them are collinear, and no external force or support reaction acts on it, the <strong>third member</strong> is a zero-force member.</p></div></div></div>
                    <aside class="note-card"><strong>Tip</strong><p>Pay close attention to joint geometry and loading. Spotting zero-force members first greatly simplifies truss analysis, especially with the method of joints.</p></aside>`
            }
        ]
    },
    4: {
        title: "Internal Loadings",
        description: "Study the internal forces in structural members, including shear, moment, and axial force.",
        sections: [
            {
                id: "internal-forces",
                title: "Internal Forces",
                content: `
                    <div class="lesson-subsection"><h4>Normal Force, Shear, and Moment</h4><p>Members under planar loads carry an internal <strong>normal force (N)</strong>, <strong>shear force (V)</strong>, and <strong>bending moment (M)</strong>.</p></div>
                    <div class="lesson-subsection"><h4>Finding Values at a Point</h4><p>Use the <strong>method of sections</strong>: draw a free-body diagram of a segment of the member, then apply the three equations of equilibrium. Always show the three internal loadings on the section in their positive directions.</p><figure class="lesson-figure"><img src="images/internal-loadings.png" alt="Two cut segments showing positive directions of N, V, and M"><figcaption>Positive directions of internal loadings.</figcaption></figure></div>`
            },
            {
                id: "shear-moment-functions",
                title: "Shear and Moment Functions",
                content: `
                    <div class="lesson-subsection"><h4>Expressing V and M in Terms of x</h4><p>Set the origin at a fixed point (normally the left end of the member), then cut a section at a distance x from it using the method of sections. For members with several loads, different x coordinates must extend between the loads.</p><figure class="lesson-figure"><img src="images/beam-x-coordinates.png" alt="Beam with distributed load w and point load P showing coordinates x1, x2, and x3"><figcaption>Separate x coordinates between loads.</figcaption></figure></div>`
            },
            {
                id: "shear-moment-diagrams",
                title: "Shear and Moment Diagrams",
                content: `
                    <div class="lesson-subsection"><h4>Graphical Relationships</h4><p>Diagrams can be drawn by plotting the shear and moment functions, or by using these two relationships.</p><figure class="lesson-figure figure-formula"><img src="images/shear-load-relationship.png" alt="dV/dx equals w: slope of the shear diagram equals intensity of distributed load"><figcaption>Slope of the shear diagram.</figcaption></figure><figure class="lesson-figure figure-formula"><img src="images/moment-shear-relationship.png" alt="dM/dx equals V: slope of the moment diagram equals shear"><figcaption>Slope of the moment diagram.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Jumps in the Diagrams</h4><p>A downward force on the beam makes the <strong>shear diagram jump downward</strong>. A counterclockwise couple moment makes the <strong>moment diagram jump downward</strong>.</p><figure class="lesson-figure figure-small"><img src="images/shear-jump.png" alt="Point load P causing a drop in the shear diagram"><figcaption>Jump in shear caused by force P.</figcaption></figure><figure class="lesson-figure figure-small"><img src="images/moment-jump.png" alt="Couple moment causing a drop in the moment diagram"><figcaption>Jump in moment caused by couple moment M′.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Method of Superposition</h4><p>A member’s moment diagram can be represented by a series of simpler shapes, one for each separate loading. The resultant moment diagram is the algebraic sum of the separate diagrams.</p></div>`
            },
            {
                id: "formula-summary",
                title: "Formula Summary",
                content: `
                    <div class="summary-group"><h4>Load and Shear</h4><div class="formula-card"><div class="formula"><span class="fraction"><span>dV</span><span>dx</span></span> = w</div><small>Slope of shear diagram = intensity of distributed load</small></div></div>
                    <div class="summary-group"><h4>Shear and Moment</h4><div class="formula-card"><div class="formula"><span class="fraction"><span>dM</span><span>dx</span></span> = V</div><small>Slope of moment diagram = shear</small></div></div>`
            }
        ]
    },
    5: {
        title: "Deflections",
        description: "Understand structural deformation and the methods used to calculate deflections and slopes.",
        sections: [
            {
                id: "deflection-overview",
                title: "Overview",
                content: `
                    <div class="lesson-subsection"><h4>Deflection and the Moment Diagram</h4><p>A member’s deflection can always be found if its moment diagram is known: <strong>positive moment</strong> bends the member concave upward, and <strong>negative moment</strong> bends it concave downward. Likewise, the general shape of the moment diagram can be determined from a known deflection curve.</p><figure class="lesson-figure"><img src="images/deflection-curve.png" alt="Beam, its deflection curve with inflection point, and its moment diagram"><figcaption>Beam, deflection curve, and moment diagram.</figcaption></figure></div>`
            },
            {
                id: "double-integration",
                title: "Double Integration Method and Moment Diagram by Parts",
                content: `
                    <div class="lesson-subsection"><h4>Deriving the Equation</h4><div class="formula-card"><span class="formula-label">FROM FLEXURE</span><div class="formula"><span class="fraction"><span>1</span><span>ρ</span></span> = <span class="fraction"><span>M</span><span>EI</span></span></div></div><div class="formula-card"><span class="formula-label">FROM CALCULUS</span><div class="formula"><span class="fraction"><span>1</span><span>ρ</span></span> = <span class="fraction"><span>y″</span><span>[1 + (y′)<sup>2</sup>]<sup>3/2</sup></span></span></div></div><div class="formula-card"><span class="formula-label">SMALL SLOPE</span><div class="formula"><span class="fraction"><span>M</span><span>EI</span></span> = <span class="fraction"><span>y″</span><span>1<sup>3/2</sup></span></span></div><small>For beams, y′ is very small, so (y′)<sup>2</sup> → 0</small></div></div>
                                       <div class="lesson-subsection"><h4>Integration Equations</h4>
                        <div class="formula-card"><span class="formula-label">MOMENT EQUATION</span><div class="formula">EI y″ = M</div></div>
                        <div class="formula-card"><span class="formula-label">SLOPE</span><div class="formula">EI y′ = ∫M dx + C<sub>1</sub></div></div>
                        <div class="formula-card"><span class="formula-label">DEFLECTION</span><div class="formula">EI y = ∫∫(M dx) dx + C<sub>1</sub>x + C<sub>2</sub></div></div>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>y′</strong> — slope of the beam</li><li><strong>y</strong> — beam deflection</li></ul></div>
                    </div>
                    <div class="lesson-subsection"><h4>Macaulay Function</h4><table class="lesson-table"><thead><tr><th>Condition</th><th>⟨x − a⟩<sup>n</sup></th></tr></thead><tbody><tr><td>x &lt; a</td><td>0</td></tr><tr><td>x ≥ a</td><td>⟨x − a⟩<sup>n</sup></td></tr></tbody></table></div>
                    <div class="lesson-subsection"><h4>Moment Diagram by Parts</h4><p>A method of dividing moment diagrams into parts whose areas and centroids are known.</p><aside class="note-card"><strong>Basic Principles</strong><ol><li>The resultant bending moment at any section caused by any load system is the algebraic sum of the bending moments at that section caused by each load acting separately.</li><li>The moment effect of any single specified loading is always some variation of the general equation y = kx<sup>n</sup>.</li></ol></aside><figure class="lesson-figure"><img src="images/moment-diagram-by-parts.png" alt="Areas and centroids of cantilever moment diagrams for couple, point load, uniform load, and triangular load"><figcaption>Areas and centroids for common loadings.</figcaption></figure></div>`
            },
            {
                id: "area-moment",
                title: "Area-Moment Method",
                content: `
                    <div class="lesson-subsection"><h4>Theorem 1</h4><p>The change in slope between tangents to the elastic curve at any two points A and B equals 1/EI multiplied by the area of the moment diagram between these two points.</p><figure class="lesson-figure"><img src="images/area-moment-theorem-1.png" alt="Elastic curve showing the angle between tangents at A and B"><figcaption>Change in slope between tangents.</figcaption></figure><div class="formula-card"><div class="formula">θ<sub>B/A</sub> = <span class="fraction"><span>1</span><span>EI</span></span> (Area <span class="fraction"><span>M</span><span>EI</span></span> A → B)</div><small>Angle of tangent B with respect to tangent A</small></div></div>
                    <div class="lesson-subsection"><h4>Theorem 2</h4><p>The deviation at any point B relative to a tangent to the elastic curve at any other point A, measured perpendicular to the original position of the beam, equals 1/EI multiplied by the moment about B of the area of the moment diagram between A and B.</p><figure class="lesson-figure"><img src="images/area-moment-theorem-2.png" alt="Elastic curve showing tangential deviations tA/B and tB/A"><figcaption>Tangential deviation.</figcaption></figure><div class="formula-card"><div class="formula">t<sub>A/B</sub> = <span class="fraction"><span>1</span><span>EI</span></span> (Area <span class="fraction"><span>M</span><span>EI</span></span> A → B) · <span class="overline">X</span><sub>A</sub></div><small>Distance from point A on the elastic curve to the tangent at B (deviation)</small></div></div>`
            },
            {
                id: "deflection-superposition",
                title: "Superposition",
                content: `
                    <div class="lesson-subsection"><h4>Deflection and Moment Formulas</h4><figure class="lesson-figure figure-chart"><img src="images/deflection-formulas.png" alt="Maximum beam deflection formulas"><figcaption>Maximum beam deflection formulas.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/moment-formulas.png" alt="Moment formulas for beams fixed at A and supported at B"><figcaption>Moment formulas for beams fixed at A and supported at B.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Simple Beam Cases</h4><figure class="lesson-figure figure-chart"><img src="images/case-1.png" alt="Case 1: Concentrated load at midspan of a simple beam"><figcaption>Case 1: Concentrated load at midspan of a simple beam.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/case-2.png" alt="Case 2: Concentrated load on a simple beam"><figcaption>Case 2: Concentrated load on a simple beam.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/case-3.png" alt="Case 3: Uniform load over the entire span of a simple beam"><figcaption>Case 3: Uniform load over the entire span of a simple beam.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Cantilever Beam Cases</h4><figure class="lesson-figure figure-chart"><img src="images/case-7.png" alt="Case 7: Concentrated load at the free end of a cantilever"><figcaption>Case 7: Concentrated load at the free end of a cantilever.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/case-8.png" alt="Case 8: Concentrated load on a cantilever"><figcaption>Case 8: Concentrated load on a cantilever.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/case-9.png" alt="Case 9: Uniform load over the entire cantilever"><figcaption>Case 9: Uniform load over the entire cantilever.</figcaption></figure></div>
                    <div class="lesson-subsection"><h4>Shortcuts and Reaction Tables</h4><figure class="lesson-figure figure-chart"><img src="images/midspan-deflection-shortcut.png" alt="Shortcut table for deflection at midspan"><figcaption>Shortcut table for deflection at midspan.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/propped-beam-reactions.png" alt="Propped beam reactions"><figcaption>Propped beam reactions.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/fixed-end-moments.png" alt="Fixed-end moments"><figcaption>Fixed-end moments.</figcaption></figure><figure class="lesson-figure figure-chart"><img src="images/cantilever-table.png" alt="Table for cantilever beams"><figcaption>Table for cantilever beams.</figcaption></figure><aside class="note-card"><strong>Note</strong><p>In the cantilever table, M = moment at the support.</p></aside></div>
                    <div class="lesson-subsection"><h4>Point-Load Analogous</h4><aside class="note-card"><strong>Steps</strong><ol><li>Convert the area of the load into a vertical concentrated load.</li><li>Use the formula for a concentrated load, then integrate.</li><li>The limits of integration should be the boundaries of the area.</li></ol></aside><div class="formula-card"><div class="formula">δ = ∫ <span class="fraction"><span>Pa<sup>2</sup>(3L − a)</span><span>6EI</span></span></div></div></div>`
            },
                        {
                id: "formula-summary",
                title: "Formula Summary",
                content: `
                    <div class="summary-group"><h4>Double Integration</h4>
                        <div class="formula-card"><span class="formula-label">FROM FLEXURE</span><div class="formula"><span class="fraction"><span>1</span><span>ρ</span></span> = <span class="fraction"><span>M</span><span>EI</span></span></div></div>
                        <div class="formula-card"><span class="formula-label">FROM CALCULUS</span><div class="formula"><span class="fraction"><span>1</span><span>ρ</span></span> = <span class="fraction"><span>y″</span><span>[1 + (y′)<sup>2</sup>]<sup>3/2</sup></span></span></div></div>
                        <div class="formula-card"><span class="formula-label">SMALL SLOPE</span><div class="formula"><span class="fraction"><span>M</span><span>EI</span></span> = <span class="fraction"><span>y″</span><span>1<sup>3/2</sup></span></span></div><small>For beams, y′ is very small, so (y′)<sup>2</sup> → 0</small></div>
                        <div class="formula-card"><span class="formula-label">MOMENT EQUATION</span><div class="formula">EI y″ = M</div></div>
                        <div class="formula-card"><span class="formula-label">SLOPE</span><div class="formula">EI y′ = ∫M dx + C<sub>1</sub></div></div>
                        <div class="formula-card"><span class="formula-label">DEFLECTION</span><div class="formula">EI y = ∫∫(M dx) dx + C<sub>1</sub>x + C<sub>2</sub></div></div></div>
                    <div class="summary-group"><h4>Macaulay Function</h4><table class="lesson-table"><thead><tr><th>Condition</th><th>⟨x − a⟩<sup>n</sup></th></tr></thead><tbody><tr><td>x &lt; a</td><td>0</td></tr><tr><td>x ≥ a</td><td>⟨x − a⟩<sup>n</sup></td></tr></tbody></table></div>
                    <div class="summary-group"><h4>Area-Moment Theorems</h4>
                        <div class="formula-card"><div class="formula">θ<sub>B/A</sub> = <span class="fraction"><span>1</span><span>EI</span></span> (Area <span class="fraction"><span>M</span><span>EI</span></span> A → B)</div><small>Angle of tangent B with respect to tangent A</small></div>
                        <div class="formula-card"><div class="formula">t<sub>A/B</sub> = <span class="fraction"><span>1</span><span>EI</span></span> (Area <span class="fraction"><span>M</span><span>EI</span></span> A → B) · <span class="overline">X</span><sub>A</sub></div><small>Distance from point A on the elastic curve to the tangent at B (deviation)</small></div></div>
                    <div class="summary-group"><h4>Point-Load Analogous</h4>
                        <div class="formula-card"><div class="formula">δ = ∫ <span class="fraction"><span>Pa<sup>2</sup>(3L − a)</span><span>6EI</span></span></div></div></div>
                    <p class="summary-note">The beam case formulas, moment formulas, and shortcut tables are shown as reference charts in the Superposition section.</p>`
            }
        ]
    },
    6: {
        title: "Moving Loads",
        description: "Learn where to place moving loads on a beam to produce the maximum shear and the maximum moment.",
        sections: [
            {
                id: "single-moving-loads",
                title: "Single Moving Loads",
                content: `
                    <div class="lesson-subsection"><h4>Load Positions</h4>
                        <p>Maximum <strong>shear</strong> occurs when the load P is at a support. Maximum <strong>moment</strong> occurs when the load is at midspan.</p>
                        <figure class="lesson-figure"><img src="images/single-moving-load.png" alt="Simple beam of span L showing the position of load P for maximum shear at the left support and for maximum moment at midspan"><figcaption>Positions of a single moving load.</figcaption></figure>
                    </div>
                    <div class="lesson-subsection"><h4>Formulas</h4>
                        <div class="formula-card"><span class="formula-label">MAXIMUM MOMENT</span><div class="formula">M<sub>max</sub> = <span class="fraction"><span>PL</span><span>4</span></span></div></div>
                        <div class="formula-card"><span class="formula-label">MAXIMUM SHEAR</span><div class="formula">V<sub>max</sub> = P</div></div>
                    </div>`
            },
            {
                id: "two-moving-loads",
                title: "Two Moving Loads",
                content: `
                    <div class="lesson-subsection"><h4>Load Arrangement</h4>
                        <p>For two moving loads, <strong>V<sub>max</sub></strong> occurs at the reaction when the larger load is over that support.</p>
                        <figure class="lesson-figure"><img src="images/two-moving-loads.png" alt="Simple beam of span L carrying a bigger load Pb and a smaller load Ps separated by distance d"><figcaption>Two moving loads, where P<sub>b</sub> &gt; P<sub>s</sub>.</figcaption></figure>
                        <div class="variable-list"><p><strong>Where:</strong></p><ul><li><strong>P<sub>s</sub></strong> — smaller load</li><li><strong>P<sub>b</sub></strong> — bigger load</li><li><strong>P</strong> — total load (P = P<sub>s</sub> + P<sub>b</sub>)</li><li><strong>d</strong> — distance between the two loads</li><li><strong>L</strong> — span of the beam</li></ul></div>
                    </div>
                    <div class="lesson-subsection"><h4>Maximum Moment</h4>
                        <div class="formula-card"><span class="formula-label">MAXIMUM MOMENT</span><div class="formula">M<sub>max</sub> = <span class="fraction"><span>(PL − P<sub>s</sub>d)<sup>2</sup></span><span>4PL</span></span></div></div>
                        <aside class="note-card"><strong>Or, follow these steps</strong><ol><li>Get the resultant load, P.</li><li>Locate P using Varignon’s Theorem.</li><li>Position the center of P<sub>b</sub> and P at the midspan of the beam.</li><li>Compute the moment under P<sub>b</sub>.</li></ol></aside>
                    </div>
                    <div class="lesson-subsection"><h4>Maximum Shear</h4>
                        <div class="formula-card"><span class="formula-label">RESULTANT</span><div class="formula">R = P<sub>b</sub> + P<sub>s</sub></div></div>
                        <div class="formula-card"><span class="formula-label">MAXIMUM SHEAR</span><div class="formula">V<sub>max</sub> = <span class="fraction"><span>PL − P<sub>s</sub>d</span><span>L</span></span></div></div>
                        <aside class="note-card"><strong>Or, follow these steps</strong><ol><li>Place the bigger load under a support.</li><li>Compute the reaction under the biggest load.</li><li>Maximum shear = reaction under the load.</li></ol></aside>
                    </div>`
            },
            {
                id: "three-moving-loads",
                title: "Three Moving Loads",
                content: `
                    <div class="lesson-subsection"><h4>General Rule</h4>
                        <p>The bending moment under a particular load is a maximum when the <strong>center of the beam is midway between that load and the resultant</strong> of all the loads then on the span. Usually, the biggest of these moments occurs under the biggest load.</p>
                    </div>
                    <div class="lesson-subsection">
                        <div class="concept-list">
                            <div><strong>Maximum Shear</strong><ol><li>Locate the resultant of the loads.</li><li>Determine the exterior load nearest to the resultant, or the biggest load.</li><li>Place that load above the support.</li><li>Make sure all loads are within the span of the beam.</li></ol></div>
                            <div><strong>Maximum Moment</strong><ul><li>Occurs under the larger load or the load nearest to the resultant.</li><li>The center between that load and the resultant of the 3 loads coincides with the midspan of the beam.</li><li>All 3 loads must be within the span; otherwise, treat the beam as having two moving loads.</li></ul></div>
                        </div>
                    </div>`
            },
            {
                id: "other-conditions",
                title: "Other Conditions",
                content: `
                    <div class="lesson-subsection">
                        <div class="concept-list">
                            <div><strong>Maximum Negative Moment</strong><p>Occurs when the bigger load is at the edge of the overhang.</p></div>
                            <div><strong>Load Spacing</strong><p>Assume d = 4.3 m if it is not given.</p></div>
                        </div>
                    </div>`
            },
            {
                id: "formula-summary",
                title: "Formula Summary",
                content: `
                    <div class="summary-group"><h4>Single Moving Load</h4>
                        <div class="formula-card"><span class="formula-label">MAXIMUM MOMENT</span><div class="formula">M<sub>max</sub> = <span class="fraction"><span>PL</span><span>4</span></span></div></div>
                        <div class="formula-card"><span class="formula-label">MAXIMUM SHEAR</span><div class="formula">V<sub>max</sub> = P</div></div>
                    </div>
                    <div class="summary-group"><h4>Two Moving Loads</h4>
                        <div class="formula-card"><span class="formula-label">MAXIMUM MOMENT</span><div class="formula">M<sub>max</sub> = <span class="fraction"><span>(PL − P<sub>s</sub>d)<sup>2</sup></span><span>4PL</span></span></div></div>
                        <div class="formula-card"><span class="formula-label">RESULTANT</span><div class="formula">R = P<sub>b</sub> + P<sub>s</sub></div></div>
                        <div class="formula-card"><span class="formula-label">MAXIMUM SHEAR</span><div class="formula">V<sub>max</sub> = <span class="fraction"><span>PL − P<sub>s</sub>d</span><span>L</span></span></div></div>
                    </div>
                    <p class="summary-note">P = P<sub>s</sub> + P<sub>b</sub>. For three moving loads, follow the placement rules in their section.</p>`
            }
        ]
    }
};


// Render the selected topic page when the topic template is present
const topicTitle = document.getElementById("topic-title");

if (topicTitle) {
    const params = new URLSearchParams(window.location.search);
    const selectedTopic = params.get("topic");
    const topic = topicData[selectedTopic];

    if (!topic) {
        window.location.href = "library.html";
    } else {
        document.title = topic.title + " | STRUCTURA";
        document.getElementById("topic-label").textContent = "TOPIC " + String(selectedTopic).padStart(2, "0");
        topicTitle.textContent = topic.title;
        document.getElementById("topic-description").textContent = topic.description;
        document.getElementById("breadcrumb-topic").textContent = topic.title;

        const navigation = document.getElementById("topic-navigation");
        const lesson = document.getElementById("topic-lesson");
        navigation.innerHTML = "";
        lesson.innerHTML = "";

        const sections = topic.sections || [
            { id: "overview", title: "Overview", content: `<p>This topic's lesson contents are being prepared.</p>` },
            { id: "key-concepts", title: "Key Concepts", content: `<p>Concepts and explanations will be added here.</p>` },
            { id: "formula-summary", title: "Formula Summary", content: `<p>Formula summary will be added here when applicable.</p>` }
        ];

        sections.forEach((section, index) => {
            const navLink = document.createElement("a");
            navLink.href = "#" + section.id;
            navLink.className = "topic-nav-link";
            navLink.textContent = section.title;
            navigation.appendChild(navLink);

            const sectionElement = document.createElement("section");
            sectionElement.className = "lesson-section";
            sectionElement.id = section.id;
            sectionElement.innerHTML = `
                <div class="lesson-section-header">
                    <span class="lesson-section-number">SECTION ${String(index + 1).padStart(2, "0")}</span>
                    <h3>${section.title}</h3>
                </div>
                <div class="lesson-section-content">${section.content}</div>
            `;
            lesson.appendChild(sectionElement);

            navLink.addEventListener("click", () => {
                navigation.querySelectorAll(".topic-nav-link").forEach(link => link.classList.remove("active"));
                navLink.classList.add("active");
            });
        });
        const firstLink = navigation.querySelector(".topic-nav-link");
        if (firstLink) firstLink.classList.add("active");
    }
}


// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

// Create the button and add it to the page
const scrollTopBtn = document.createElement("button");
scrollTopBtn.type = "button";
scrollTopBtn.className = "scroll-top-btn";
scrollTopBtn.textContent = "↑";
scrollTopBtn.setAttribute("aria-label", "Scroll back to top");
scrollTopBtn.setAttribute("title", "Back to top");
document.body.appendChild(scrollTopBtn);

// Show the button only after scrolling down 300 pixels
function toggleScrollTopButton() {
    scrollTopBtn.classList.toggle("show", window.scrollY > 300);
}

window.addEventListener("scroll", toggleScrollTopButton);
toggleScrollTopButton();

// Smoothly scroll to the top when clicked
scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// ==========================================
// NEXT TOPIC BUTTON
// ==========================================

const lessonArea = document.getElementById("topic-lesson");

if (lessonArea) {
    const currentTopic = Number(new URLSearchParams(window.location.search).get("topic"));

    if (topicData[currentTopic]) {
        const nextTopic = topicData[currentTopic + 1];
        const nextLink = document.createElement("a");
        nextLink.className = "next-topic";

        if (nextTopic) {
            // Go to the following topic
            nextLink.href = "topic.html?topic=" + (currentTopic + 1);
            nextLink.innerHTML = `
                <span>
                    <small>NEXT TOPIC</small>
                    <strong>${nextTopic.title}</strong>
                </span>
                <span class="next-topic-arrow">→</span>`;
        } else {
            // Last topic: go back to the Library
            nextLink.href = "library.html";
            nextLink.innerHTML = `
                <span>
                    <small>YOU'VE REACHED THE LAST TOPIC</small>
                    <strong>Back to Library</strong>
                </span>
                <span class="next-topic-arrow">→</span>`;
        }

        lessonArea.appendChild(nextLink);
    }
}
// ==========================================
// PREVIOUS TOPIC BUTTON
// ==========================================

if (lessonArea) {
    const previousNumber = Number(new URLSearchParams(window.location.search).get("topic")) - 1;
    const previousTopic = topicData[previousNumber];
    const nextButton = lessonArea.querySelector(".next-topic");

    // Topic 1 has no previous topic, so no button is added there
    if (previousTopic && nextButton) {
        const buttonRow = document.createElement("div");
        buttonRow.className = "topic-pager";

        const previousLink = document.createElement("a");
        previousLink.className = "next-topic previous-topic";
        previousLink.href = "topic.html?topic=" + previousNumber;
        previousLink.innerHTML = `
            <span class="next-topic-arrow">←</span>
            <span>
                <small>PREVIOUS TOPIC</small>
                <strong>${previousTopic.title}</strong>
            </span>`;

        // Place both buttons side by side
        buttonRow.append(previousLink, nextButton);
        lessonArea.appendChild(buttonRow);
    }
}
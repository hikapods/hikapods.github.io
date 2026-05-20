const categoryColors = {
  core: "#a78bfa",
  delivery: "#60a5fa",
  boundary: "#fbbf24",
  outcome: "#34d399",
  memory_type: "#38bdf8",
  behavior: "#f87171",
  experiment: "#9ca3af",
  future: "#a3e635",
};

const categoryRadii = {
  core: 16,
  delivery: 11,
  boundary: 12,
  outcome: 13,
  memory_type: 12,
  behavior: 12,
  experiment: 9,
  future: 10,
};

const svg = d3.select("#graph");
const detailsPanel = d3.select("#details");

const width = document.getElementById("graph").clientWidth;
const height = document.getElementById("graph").clientHeight;

svg.attr("viewBox", [0, 0, width, height]);

const g = svg.append("g");

// Add zoom and pan
const zoom = d3.zoom()
  .scaleExtent([0.3, 3])
  .on("zoom", (event) => {
    g.attr("transform", event.transform);
  });

svg.call(zoom);

// Build node and link data
const nodes = nodeData.map(d => ({ ...d }));
const links = linkData.map(d => ({ ...d }));

// Force simulation
const simulation = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id).distance(80).strength(0.7))
  .force("charge", d3.forceManyBody().strength(-280))
  .force("center", d3.forceCenter(width / 2, height / 2))
  .force("collide", d3.forceCollide().radius(d => categoryRadii[d.category] + 6));

// Draw links
const link = g.append("g")
  .attr("class", "links")
  .selectAll("line")
  .data(links)
  .join("line")
  .attr("class", d => `link ${d.type === "dashed" ? "dashed" : ""}`);

// Draw nodes
const node = g.append("g")
  .attr("class", "nodes")
  .selectAll("g")
  .data(nodes)
  .join("g")
  .attr("class", "node")
  .call(drag(simulation));

node.append("circle")
  .attr("r", d => categoryRadii[d.category])
  .attr("fill", d => categoryColors[d.category]);

node.append("text")
  .attr("dy", d => categoryRadii[d.category] + 12)
  .attr("text-anchor", "middle")
  .text(d => d.label);

// Click handler for details panel
node.on("click", function(event, d) {
  // Highlight selected node
  d3.selectAll(".node").classed("selected", false);
  d3.select(this).classed("selected", true);

  // Highlight connected links
  link.classed("highlighted", l => l.source.id === d.id || l.target.id === d.id);

  // Update details panel
  const connectedLinks = links.filter(l => l.source.id === d.id || l.target.id === d.id);
  const connectedExperiments = connectedLinks
    .map(l => l.source.id === d.id ? l.target : l.source)
    .filter(n => n.category === "experiment")
    .map(n => n.label);

  let evidenceHTML = "";
  if (connectedExperiments.length > 0) {
    evidenceHTML = `
      <div class="evidence-list">
        <h3>Supporting Evidence</h3>
        <ul>
          ${connectedExperiments.map(e => `<li>${e}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  detailsPanel.html(`
    <h2>${d.label}</h2>
    <span class="category-tag">${d.category.replace("_", " ")}</span>
    <p>${d.description}</p>
    ${evidenceHTML}
  `);
});

// Tick function updates positions
simulation.on("tick", () => {
  link
    .attr("x1", d => d.source.x)
    .attr("y1", d => d.source.y)
    .attr("x2", d => d.target.x)
    .attr("y2", d => d.target.y);

  node.attr("transform", d => `translate(${d.x},${d.y})`);
});

// Drag behavior
function drag(simulation) {
  function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
  }

  function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
  }

  function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
  }

  return d3.drag()
    .on("start", dragstarted)
    .on("drag", dragged)
    .on("end", dragended);
}
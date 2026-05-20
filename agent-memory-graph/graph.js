const graph = window.graph;

if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.links)) {
  console.error("Bad graph object:", graph);
  throw new Error("graph data not found or wrong shape. Expected window.graph = { nodes: [], links: [] }.");
}

const colorByType = {
  core: "#a78bfa",
  delivery: "#93c5fd",
  boundary: "#facc15",
  outcome: "#86efac",
  memory_type: "#67e8f9",
  behavior: "#fda4af",
  experiment: "#cbd5e1",
  future: "#bef264"
};

const typeLabels = {
  core: "Core mechanism",
  delivery: "Delivery mechanism",
  boundary: "Boundary condition",
  outcome: "Memory outcome",
  memory_type: "Memory type",
  behavior: "Behavioral consequence",
  experiment: "Experiment",
  future: "Future work"
};

const svg = d3.select("#graph");
const details = d3.select("#details");

d3.select("#node-count").text(`${graph.nodes.length} nodes`);
d3.select("#link-count").text(`${graph.links.length} links`);

const width = svg.node().clientWidth || 1000;
const height = svg.node().clientHeight || 720;

svg.attr("viewBox", [0, 0, width, height]);

const zoomGroup = svg.append("g");

const defs = svg.append("defs");

const glow = defs
  .append("filter")
  .attr("id", "soft-glow")
  .attr("x", "-80%")
  .attr("y", "-80%")
  .attr("width", "260%")
  .attr("height", "260%");

glow
  .append("feGaussianBlur")
  .attr("stdDeviation", "3.5")
  .attr("result", "coloredBlur");

const glowMerge = glow.append("feMerge");
glowMerge.append("feMergeNode").attr("in", "coloredBlur");
glowMerge.append("feMergeNode").attr("in", "SourceGraphic");

const zoom = d3.zoom()
  .scaleExtent([0.32, 3.2])
  .on("zoom", (event) => {
    zoomGroup.attr("transform", event.transform);
  });

svg.call(zoom);

const link = zoomGroup
  .append("g")
  .attr("class", "links")
  .selectAll("line")
  .data(graph.links)
  .join("line")
  .attr("class", "link")
  .attr("stroke-width", d => getLinkWidth(d))
  .attr("stroke-dasharray", d => {
    if (d.lineType === "dashed") return "6 7";
    return null;
  });

const linkLabel = zoomGroup
  .append("g")
  .attr("class", "link-labels")
  .selectAll("text")
  .data(graph.links)
  .join("text")
  .attr("class", "link-label")
  .text(d => d.relation || "");

const node = zoomGroup
  .append("g")
  .attr("class", "nodes")
  .selectAll("g")
  .data(graph.nodes)
  .join("g")
  .attr("class", "node")
  .call(
    d3.drag()
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end", dragended)
  )
  .on("mouseenter", function(event, d) {
    d3.select(this)
      .select("circle")
      .transition()
      .duration(160)
      .attr("r", getRadius(d) + 3);

    d3.select(this)
      .select("text")
      .transition()
      .duration(160)
      .style("opacity", 1);
  })
  .on("mouseleave", function(event, d) {
    d3.select(this)
      .select("circle")
      .transition()
      .duration(160)
      .attr("r", getRadius(d));

    d3.select(this)
      .select("text")
      .transition()
      .duration(160)
      .style("opacity", getLabelOpacity(d));
  })
  .on("click", (event, d) => {
    event.stopPropagation();
    showDetails(d);
    focusNode(d);
  });

node
  .append("circle")
  .attr("r", d => getRadius(d))
  .attr("fill", d => colorByType[d.type] || "#f5f5f7")
  .attr("filter", "url(#soft-glow)");

node
  .append("text")
  .attr("x", d => getRadius(d) + 9)
  .attr("y", 4)
  .style("opacity", d => getLabelOpacity(d))
  .text(d => d.label);

svg.on("click", () => {
  resetFocus();
  details.html(`
    <p class="details-kicker">Selected Node</p>
    <h2>Select a node</h2>
    <p>
      Click any node to focus its direct relationships and inspect its role in the thesis model.
    </p>
  `);
});

const simulation = d3.forceSimulation(graph.nodes)
  .force(
    "link",
    d3.forceLink(graph.links)
      .id(d => d.id)
      .distance(d => getLinkDistance(d))
      .strength(0.42)
  )
  .force("charge", d3.forceManyBody().strength(-680))
  .force("center", d3.forceCenter(width / 2, height / 2))
  .force("collision", d3.forceCollide().radius(d => getCollisionRadius(d)))
  .force("x", d3.forceX(d => getTargetX(d)).strength(0.045))
  .force("y", d3.forceY(d => getTargetY(d)).strength(0.06))
  .velocityDecay(0.62)
  .alphaDecay(0.032)
  .on("tick", ticked);

function ticked() {
  link
    .attr("x1", d => d.source.x)
    .attr("y1", d => d.source.y)
    .attr("x2", d => d.target.x)
    .attr("y2", d => d.target.y);

  linkLabel
    .attr("x", d => (d.source.x + d.target.x) / 2)
    .attr("y", d => (d.source.y + d.target.y) / 2);

  node.attr("transform", d => `translate(${d.x},${d.y})`);
}

function getRadius(d) {
  if (d.type === "core") return 15;
  if (d.type === "experiment") return 9;
  if (d.type === "future") return 9;
  return 10.5;
}

function getCollisionRadius(d) {
  if (d.type === "core") return 62;
  if (d.type === "experiment") return 50;
  return 54;
}

function getLabelOpacity(d) {
  if (d.type === "core") return 1;
  if (d.type === "experiment") return 0.62;
  return 0.78;
}

function getLinkWidth(d) {
  const relation = d.relation || "";

  if (relation.includes("future")) return 1.4;
  if (relation.includes("supports")) return 1.5;
  if (relation.includes("produces")) return 1.5;
  if (relation.includes("tests")) return 1.2;

  return 1.1;
}

function getLinkDistance(d) {
  const relation = d.relation || "";

  if (relation.includes("classified")) return 110;
  if (relation.includes("supports")) return 95;
  if (relation.includes("tests")) return 100;
  if (relation.includes("future")) return 120;

  return 125;
}

function getTargetX(d) {
  const positions = {
    core: 0.43,
    delivery: 0.20,
    boundary: 0.43,
    outcome: 0.57,
    memory_type: 0.72,
    behavior: 0.84,
    experiment: 0.25,
    future: 0.78
  };

  return width * (positions[d.type] || 0.5);
}

function getTargetY(d) {
  const positions = {
    core: 0.32,
    delivery: 0.34,
    boundary: 0.58,
    outcome: 0.46,
    memory_type: 0.55,
    behavior: 0.69,
    experiment: 0.78,
    future: 0.23
  };

  return height * (positions[d.type] || 0.5);
}

function getNodeId(nodeLike) {
  return typeof nodeLike === "object" ? nodeLike.id : nodeLike;
}

function getConnectedNodeIds(selectedId) {
  const connected = new Set([selectedId]);

  graph.links.forEach(link => {
    const sourceId = getNodeId(link.source);
    const targetId = getNodeId(link.target);

    if (sourceId === selectedId) connected.add(targetId);
    if (targetId === selectedId) connected.add(sourceId);
  });

  return connected;
}

function isConnectedLink(linkDatum, selectedId) {
  const sourceId = getNodeId(linkDatum.source);
  const targetId = getNodeId(linkDatum.target);

  return sourceId === selectedId || targetId === selectedId;
}

function focusNode(selected) {
  const connected = getConnectedNodeIds(selected.id);

  node
    .transition()
    .duration(240)
    .style("opacity", d => connected.has(d.id) ? 1 : 0.16);

  node
    .select("circle")
    .transition()
    .duration(240)
    .attr("stroke-width", d => d.id === selected.id ? 2.6 : 1.1)
    .attr("r", d => d.id === selected.id ? getRadius(d) + 4 : getRadius(d));

  node
    .select("text")
    .transition()
    .duration(240)
    .style("opacity", d => connected.has(d.id) ? 1 : 0.08);

  link
    .transition()
    .duration(240)
    .style("stroke-opacity", d => isConnectedLink(d, selected.id) ? 0.86 : 0.035)
    .attr("stroke-width", d => isConnectedLink(d, selected.id) ? getLinkWidth(d) + 1.2 : getLinkWidth(d));

  linkLabel
    .transition()
    .duration(240)
    .style("opacity", d => isConnectedLink(d, selected.id) ? 0.86 : 0);
}

function resetFocus() {
  node
    .transition()
    .duration(240)
    .style("opacity", 1);

  node
    .select("circle")
    .transition()
    .duration(240)
    .attr("stroke-width", 1.1)
    .attr("r", d => getRadius(d));

  node
    .select("text")
    .transition()
    .duration(240)
    .style("opacity", d => getLabelOpacity(d));

  link
    .transition()
    .duration(240)
    .style("stroke-opacity", 0.18)
    .attr("stroke-width", d => getLinkWidth(d));

  linkLabel
    .transition()
    .duration(240)
    .style("opacity", 0);
}

function showDetails(d) {
  const connectedLinks = graph.links.filter(link => {
    const sourceId = getNodeId(link.source);
    const targetId = getNodeId(link.target);

    return sourceId === d.id || targetId === d.id;
  });

  const connectionRows = connectedLinks
    .map(link => {
      const sourceId = getNodeId(link.source);
      const targetId = getNodeId(link.target);
      const otherId = sourceId === d.id ? targetId : sourceId;
      const otherNode = graph.nodes.find(n => n.id === otherId);

      return `
        <div class="connection-row">
          <strong>${link.relation || "connected"}</strong>
          <span>${otherNode ? otherNode.label : otherId}</span>
        </div>
      `;
    })
    .join("");

  details.html(`
    <p class="details-kicker">Selected Node</p>
    <h2>${d.label}</h2>
    <span class="type-chip">${typeLabels[d.type] || d.type}</span>
    <p>${d.description || "No description available."}</p>

    <div class="connection-list">
      ${connectionRows || `
        <div class="connection-row">
          <strong>No direct connections</strong>
          <span>This node is currently isolated in the graph data.</span>
        </div>
      `}
    </div>
  `);
}

function dragstarted(event, d) {
  if (!event.active) simulation.alphaTarget(0.22).restart();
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
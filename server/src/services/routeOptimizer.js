// Simple greedy route optimizer placeholder
function euclidean(a, b) {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  return Math.sqrt(dx*dx + dy*dy);
}

exports.generateRoute = function(points) {
  if (!points || points.length === 0) return [];
  // Start at first point and greedily pick nearest
  const route = [];
  const remaining = points.slice();
  let current = remaining.shift();
  route.push(current);
  while (remaining.length) {
    let nearestIdx = 0, nearestDist = euclidean(current.coordinates, remaining[0].coordinates);
    for (let i=1;i<remaining.length;i++){
      const d = euclidean(current.coordinates, remaining[i].coordinates);
      if (d < nearestDist) { nearestDist = d; nearestIdx = i; }
    }
    current = remaining.splice(nearestIdx,1)[0];
    route.push(current);
  }
  return route;
};

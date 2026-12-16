const map = `COM)B
B)C
C)D
D)E
E)F
B)G
G)H
D)I
E)J
J)K
K)L`;

const getOrbits = (map) => {
  const mapOrbit = {};

  const orbits = map.split("\n").map((orbit) => orbit.split(")"));

  orbits.forEach(([key, value]) => {
    if (!(key in mapOrbit)) {
      mapOrbit[key] = [value];
    } else {
      mapOrbit[key].push(value);
    }
  });

  return mapOrbit;
};

const getConnections = (orbits, connections, key) => {
  if (!(key in orbits)) return;

  for (const orbit of orbits[key]) {
    connections[orbit] = connections[key] + 1;
    getConnections(orbits, connections, orbit);
  }

  return connections;
};

const orbits = getOrbits(map);
const connections = getConnections(orbits, { COM: 0 }, "COM");
const totalConnections = Object.values(connections).reduce((a, b) => a + b);

console.log(totalConnections);

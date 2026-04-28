export function assignRoles(players, config) {
  const roleList = [];

  Object.entries(config.roles).forEach(([roleId, count]) => {
    for (let i = 0; i < count; i++) {
      roleList.push(roleId.toUpperCase());
    }
  });

  while (roleList.length < players.length) {
    roleList.push('VATANDAS');
  }

  for (let i = roleList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roleList[i], roleList[j]] = [roleList[j], roleList[i]];
  }

  return players.map((player, index) => ({
    ...player,
    role: roleList[index],
  }));
}

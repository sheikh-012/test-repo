async function getActiveUserNames(fetchUsers) {
  const users = await fetchUsers();

  const activeUsers = users.filter((user) => user.active === true);

  const name = activeUsers.map((user) => user.name.trim());

  return name.sort();
}

export default getActiveUserNames;
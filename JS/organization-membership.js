const organizationMembershipKey = "iskommunity.organizationMembership";
const memberOrganizations = {
  sparcs: "SPARCS",
  koro: "Koro Kantahanay"
};

function readOrganizationMembership(knownIds = Object.keys(memberOrganizations)) {
  const membership = Object.fromEntries(
    Object.keys(memberOrganizations).map((id) => [id, "joined"])
  );
  try {
    const saved = JSON.parse(localStorage.getItem(organizationMembershipKey));
    for (const id of knownIds) {
      if (["joined", "pending", "left"].includes(saved?.[id])) membership[id] = saved[id];
    }
  } catch {
    // Use the default membership list when storage is unavailable.
  }
  return membership;
}

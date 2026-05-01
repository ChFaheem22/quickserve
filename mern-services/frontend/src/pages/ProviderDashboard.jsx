export default function ProviderDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user.providerType === "plumber") {
    return <h1>Plumber Dashboard</h1>;
  }

  if (user.providerType === "electrician") {
    return <h1>Electrician Dashboard</h1>;
  }

  if (user.providerType === "ac") {
    return <h1>AC Repair Dashboard</h1>;
  }

  return <h1>Provider Dashboard</h1>;
}
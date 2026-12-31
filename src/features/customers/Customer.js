import { useSelector } from "react-redux";

function Customer() {
  const fullName = useSelector((state) => state.fullName);

  return (
    <h2>{fullName ? `👋 Welcome, ${fullName}` : "Create a customer to get started"}</h2>
  );
}

export default Customer;

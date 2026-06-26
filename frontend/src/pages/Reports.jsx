import Navbar from "../components/Navbar";

function Reports() {
  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>Reports</h1>

        <button>Daily Report</button>
        <button>Weekly Report</button>
        <button>Monthly Report</button>
      </div>
    </>
  );
}

export default Reports;
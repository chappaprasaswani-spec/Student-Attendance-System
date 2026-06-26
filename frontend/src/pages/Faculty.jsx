import Navbar from "../components/Navbar";

function Faculty() {
  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>Faculty</h1>

        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              <th>Subject</th>
              <th>Department</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>John</td>
              <td>DBMS</td>
              <td>BCA</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Faculty;
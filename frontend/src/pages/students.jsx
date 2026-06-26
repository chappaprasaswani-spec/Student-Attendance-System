import "../styles/students.css";

export default function Students() {
  return (
    <div className="students-container">
      <h1>Students</h1>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>1</td>
              <td>Rahul</td>
              <td>BCA</td>
            </tr>

            <tr>
              <td>2</td>
              <td>Priya</td>
              <td>BCA</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
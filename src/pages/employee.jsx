import { useState } from "react";
import * as ReactWindow from "react-window";
const { FixedSizeList: List } = ReactWindow;
import { employees } from "../data";

function Row({ index, style }) {
  const employee = employees[index];

  return (
    <div
      style={{
        ...style,
        borderBottom: "1px solid #ddd",
        paddingLeft: 10,
        display: "flex",
        alignItems: "center",
      }}
    >
      {employee.name} - {employee.department}
    </div>
  );
}

export default function Employees() {
  const [virtualized, setVirtualized] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <h1>Employees ({employees.length})</h1>

      <button onClick={() => setVirtualized(!virtualized)}>
        {virtualized
          ? "Show Normal List"
          : "Show Virtualized List"}
      </button>

      <hr />

      {!virtualized ? (
        <div
          style={{
            height: 500,
            overflow: "auto",
            border: "1px solid gray",
          }}
        >
          {employees.map((emp) => (
            <div
              key={emp.id}
              style={{
                height: 40,
                borderBottom: "1px solid #eee",
                display: "flex",
                alignItems: "center",
                paddingLeft: 10,
              }}
            >
              {emp.name} - {emp.department}
            </div>
          ))}
        </div>
      ) : (
        <List
          height={500}
          width={500}
          itemCount={employees.length}
          itemSize={40}
        >
          {Row}
        </List>
      )}
    </div>
  );
}
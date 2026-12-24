function Table() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        className="overflow-hidden rounded-lg border border-gray-400"
        style={{ pointerEvents: 'auto' }}
      >
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="border-b border-r border-gray-400 px-4 py-2">Name</th>
              <th className="border-b border-gray-400 px-4 py-2">Age</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border-r border-gray-400 px-4 py-2">Naol</td>
              <td className="px-4 py-2">17</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Table;

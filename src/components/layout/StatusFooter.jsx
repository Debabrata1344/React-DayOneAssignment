export function StatusFooter({ status = "All systems operational" }) {
  return <footer className="status-footer">Status: {status}</footer>;
}
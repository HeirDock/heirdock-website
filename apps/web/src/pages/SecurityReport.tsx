// The policy page that /.well-known/security.txt points to: keep its address.
export default function SecurityReport() {
  return (
    <section className="section">
      <div className="container container--narrow legal-content">
        <h1>Report a security problem</h1>
        <p>
          If you've found a security problem in HeirDock, please tell us at{" "}
          <a href="mailto:security@heirdock.com">security@heirdock.com</a>. We
          read every report.
        </p>

        <h2>What to send</h2>
        <ul>
          <li>What you found, and where (the web address or the app version).</li>
          <li>The steps to see it for yourself.</li>
          <li>What someone could do with it.</li>
        </ul>
        <p>
          Please don't send other people's personal information. If you came
          across any, tell us, but don't include it.
        </p>

        <h2>What to expect</h2>
        <ul>
          <li>We aim to reply within 3 business days.</li>
          <li>
            We tell you whether we could confirm the problem, and when it's
            fixed.
          </li>
        </ul>

        <h2>Please</h2>
        <ul>
          <li>Use only your own account and your own test data.</li>
          <li>
            Don't look at, change, copy or delete anyone else's information.
          </li>
          <li>
            Don't run tests that could slow down or stop the service. Don't
            send spam, and don't try to trick our staff or customers.
          </li>
          <li>Keep the problem private until we've fixed it.</li>
        </ul>
        <p>We don't pay for reports.</p>
      </div>
    </section>
  );
}

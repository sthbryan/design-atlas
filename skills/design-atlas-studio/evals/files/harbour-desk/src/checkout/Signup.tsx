export function Signup({ onNext }: { onNext: () => void }) {
  return (
    <section>
      <h4>Create an account</h4>
      <label>Email</label>
      <input type="text" autoComplete="off" />
      <label>Password</label>
      <input type="password" autoComplete="off" />
      <input type="checkbox" /> I accept the terms
      <a onClick={onNext}>Continue</a>
    </section>
  );
}

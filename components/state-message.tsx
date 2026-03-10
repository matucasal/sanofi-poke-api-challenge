type StateMessageProps = {
  title: string;
  description: string;
};

export function StateMessage({ title, description }: StateMessageProps) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

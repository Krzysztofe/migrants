type Props = {
  children: React.ReactNode;
};

const CallTo = ({ children }: Props) => {
  return (
    <section className="bg-black border-t-6 border-accent">
      <div className="container py-20">{children}</div>
    </section>
  );
};

export default CallTo;

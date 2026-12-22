type Props = {
  message: string;
  className?: string;
};

const AccentHeaderSmall = ({ message, className }: Props) => {
  return (
    <h3
      className={`bg-white font-bold px-10 py-6 border-l-16 border-accent ${className ? className : ""}`}
    >
      {message}
    </h3>
  );
};

export default AccentHeaderSmall;

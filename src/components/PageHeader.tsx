type Props = {
  title: string;
};

function PageHeader({ title }: Props) {
  return <h2 style={{ marginBottom: "20px" }}>{title}</h2>;
}

export default PageHeader;
export default function Image({ alt = "", priority, ...props }) {
  return <img alt={alt} {...props} />;
}

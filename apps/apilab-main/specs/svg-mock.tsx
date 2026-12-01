// SVGR turns .svg imports into React components in the Next.js build;
// Jest gets a plain <svg> stub instead.
export default function SvgMock(props: React.SVGProps<SVGSVGElement>) {
  return <svg {...props} />;
}

export const metadata = {
  title: {
    absolute: "My Files",
  },
};

export default async function FilePath({ params }) {
  const { filePath } = await params;
  return <div>File: /{filePath?.join("/")}</div>;
}

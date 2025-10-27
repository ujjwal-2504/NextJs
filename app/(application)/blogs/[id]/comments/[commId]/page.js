export default async function page({ params }) {
  const paramsObj = await params;
  const { commId, id } = paramsObj;
  console.log(paramsObj);

  return (
    <div>
      Comments of {commId} of blog: {id}
    </div>
  );
}

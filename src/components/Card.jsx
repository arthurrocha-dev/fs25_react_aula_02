const IMG_URL = "https://i.pravatar.cc/150?img=";

export const Card = (props) => {
  return (
    <div>
      <img src={`${IMG_URL}${props.userId}`} alt="" />
      <h5>{props.title}</h5>
      <p>{props.body}</p>
    </div>
  );
};

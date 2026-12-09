const User = ({ fullname, city, age }) => {
  // const {fullname, city,age} = props

  return (
    <div>
      <h3>Fullname: {fullname}</h3>
      <h3>Age: {age}</h3>
      <h3>City: {city}</h3>
    </div>
  );
};

export default User;

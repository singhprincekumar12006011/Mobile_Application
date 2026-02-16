export const users = [
  {
    id: "DM",
    password: "DM123",
    role: "DM",
  },
  {
    id: "AGM",
    password: "AGM123",
    role: "AGM",
  },
  {
    id: "LT",
    password: "LT123",
    role: "LT",
  },
  {
    id: "Driver",
    password: "Driver123",
    role: "Driver",
  },
  {
    id: "Tranporter",
    password: "Trans123",
    role: "Transporter",
  },
  {
    id: "StateManager",
    password: "State123",
    role: "StateManager",
  },
];

const generateToken = (id, password) => {
  return btoa(`${id}:${password}`);
};


export const checkUser = (id, password) => {
  const user = users.find(
    (user) => user.id === id && user.password === password,
  );


  if(user) {

    const token = generateToken(user.id, user.password);
    return {
        id: user.id,
        role: user.role,
        status: true,
        token: token
    }
  }

  return{
    status: false,
    message: "User Not Found"
  }
};

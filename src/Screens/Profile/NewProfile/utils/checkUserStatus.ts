export const checkUserStatus = (phone: string) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const alreadyUser = phone.includes("9624"); // Dummy logic

      resolve({
        isUser: alreadyUser,
        statusMsg: alreadyUser
          ? "Hey 👋 I'm using Dylr App — stay connected!"
          : null,
      });
    }, 600);
  });
};

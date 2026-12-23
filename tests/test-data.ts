type Credentials  =
{
  email: string;
  password: string;
  role: string | undefined;
}

export const validUser: Credentials = {
  email: "user@example.com",
  password: "password123",
  role: "user"
};

export const getLoginUrl = (env: string): string => {
    return `https://${env}.example.com/login`;
}
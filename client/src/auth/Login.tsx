import { Input } from "@/components/ui/input";
import { Loader2, LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@radix-ui/react-separator";
import { Link } from "react-router-dom";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { userLoginSchema, type LoginInputState } from "@/schema/userSchema";

const Login = () => {
  const [input, setInput] = useState<LoginInputState>({
    email: "",
    password: "",
  });

  const [error, setError] = useState<Partial<LoginInputState>>({});
  const changeEventhanlder = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };
  const loginSubmitHandler = (e: FormEvent) => {
    e.preventDefault();
    const result = userLoginSchema.safeParse(input);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setError(fieldErrors as Partial<LoginInputState>);
      return;
    }
    console.log(input);
  };
  const loading = false;
  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        className="md:p-8 w-full max-w-md rounded-lg md:border border-gray-200 mx-4"
        onSubmit={loginSubmitHandler}
      >
        <div>
          <h1 className="font-bold text-2xl text-center mx-auto mb-3">
            Shankar Eats
          </h1>
        </div>
        <div className="mb-4">
          <div className="relative">
            <Input
              type="Email"
              placeholder="Enter your email"
              className="pl-10 focus-visible:ring-1"
              name="email"
              value={input.email}
              onChange={changeEventhanlder}
            />
            <Mail className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
            {error && (
              <span className="text-sm text-red-500">{error.email}</span>
            )}
          </div>
        </div>
        <div className="mb-4">
          <div className="relative">
            <Input
              type="Password"
              placeholder="Enter your password "
              className="pl-10 focus-visible:ring-1"
              name="password"
              value={input.password}
              onChange={changeEventhanlder}
            />
            <LockKeyhole className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
            {error && (
              <span className="text-sm text-red-500">{error.password}</span>
            )}
          </div>
        </div>
        <div className="mb-10 text-center">
          {loading ? (
            <Button
              disabled
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              <Loader2 className=" mr-2 h-2 animate-spin " />
              Please Wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              LogIn
            </Button>
          )}
          <div className="mt-4">
            <Link to="/forgot-password" className="text-blue-500">
              Forgot Password
            </Link>
          </div>
        </div>
        <Separator />
        <p className="">
          Don't have account ? {""}
          <Link to="/signup" className="text-blue-500">
            SignUp
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;

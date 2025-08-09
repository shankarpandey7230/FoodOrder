import { Input } from "@/components/ui/input";
import { Loader2, LockKeyhole, Mail, PhoneOutgoing, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@radix-ui/react-separator";
import { Link } from "react-router-dom";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { userSignupSchema, type SignUpInputState } from "@/schema/userSchema";

const SignUp = () => {
  const [input, setInput] = useState<SignUpInputState>({
    fullname: "",
    email: "",
    password: "",
    contact: "",
  });
  const [error, setError] = useState<Partial<SignUpInputState>>({});

  const changeEventhanlder = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };
  const loginSubmitHandler = (e: FormEvent) => {
    e.preventDefault();
    // form validation check starts here
    const result = userSignupSchema.safeParse(input);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      // console.log(fieldErrors);
      setError(fieldErrors as Partial<SignUpInputState>);
      return;
    }
    // login api implementation will start here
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
              type="text"
              placeholder="Enter your name"
              className="pl-10 focus-visible:ring-1"
              name="fullname"
              value={input.fullname}
              onChange={changeEventhanlder}
            />
            <User className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
            {error && (
              <span className="text-sm text-red-500">{error.fullname}</span>
            )}
          </div>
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
        <div className="mb-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Enter your Contact Number"
              className="pl-10 focus-visible:ring-1"
              name="contact"
              value={input.contact}
              onChange={changeEventhanlder}
            />
            <PhoneOutgoing className="absolute inset-y-2 left-2 text-gray-500 pointer-events-none" />
            {error && (
              <span className="text-sm text-red-500">{error.contact}</span>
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
              SignUp
            </Button>
          )}
        </div>
        <Separator />
        <p className="">
          Already have account ? {""}
          <Link to="/login" className="text-blue-500">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;

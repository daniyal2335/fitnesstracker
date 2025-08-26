import { useState } from "react";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, Input, Button, Container } from "../components/ui";

export default function Register() {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registration successful!");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage(`❌ ${data.error}`);
      }
    } catch (err) {
      setMessage("❌ Server error, try again later");
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center">
      <Container maxWidth="md">
        <Card title="Register" className="max-w-md mx-auto">
          <form onSubmit={handleRegister} className="space-y-6">
            <Input
              label="Username"
              name="username"
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <Input
              label="Full Name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" className="w-full">
              Register
            </Button>
          </form>

          {message && (
            <p className="text-center mt-4 text-sm text-gray-600">{message}</p>
          )}
        </Card>
      </Container>
    </div>
  );
}

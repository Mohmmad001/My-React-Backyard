# 🧩 Reusable Form Component

**One form to handle them all. Configure it once, reuse it everywhere.**

A reusable and configurable React Form component designed to handle different forms without rewriting the same JSX every time.

It might look a little complicated at first, but once you understand how its props work, creating forms becomes much easier.

## ✨ Features

- **Dynamic Inputs:** Generate form fields using an array of configurations.
- **Reusable Selects:** Add dropdown fields with custom options.
- **Flexible Requests:** Supports different HTTP methods and API endpoints.
- **Authentication Support:** Send JWT tokens with protected requests.
- **Token Storage:** Optionally save authentication tokens after successful requests.
- **Custom Success Handling:** Run your own callback after a successful request.
- **Navigation Support:** Navigate to another route after submission.
- **Reusable Design:** Use the same component for registration, login, creating records, editing records, and more.

## 🛠️ Installation

Copy `Form.jsx` and `Form.css` into your React project.

Make sure your project has React Router installed if you want to use the navigation functionality:

```bash
npm install react-router-dom
```

## 🧠 How It Works

The component receives configuration through props.

Instead of manually writing every input field, you provide an array describing the fields you need.

The component takes care of rendering them and handling the form submission.

### 1. Basic Inputs

Pass an `inputs` array:

```jsx
<Form
  inputs={[
    { label: "Company", name: "company", type: "text" },
    { label: "Position", name: "position", type: "text" },
  ]}
/>
```

Each object describes one input field.

| Property | Description |
|---|---|
| `label` | Text displayed above the input |
| `name` | Key used when building the request body |
| `type` | HTML input type, such as `text` or `password` |

### 2. Select Fields

You can also pass dropdown configurations through `CheckBox` (the original prop name):

```jsx
<Form
  CheckBox={[
    {
      label: "status",
      options: ["Pending", "Accepted", "Declined"],
      state: status,
      setState: setStatus,
    },
  ]}
/>
```

| Property | Description |
|---|---|
| `label` | Field name used in the request body |
| `options` | Available dropdown options |
| `state` | Current selected value |
| `setState` | Function used to update the selected value |

**Why `state` and `setState`?**

The parent component owns the selected value. The Form component displays it and calls `setState` whenever the user selects another option.

### 3. Form Submission

You can configure the request using these props:

| Prop | Description |
|---|---|
| `action` | API endpoint |
| `method` | HTTP method, such as `POST` or `PATCH` |
| `authJWT` | Whether to attach the JWT to the request |
| `token` | Whether to save the returned token |
| `onSucess` | Callback executed after a successful request |
| `navTo` | Route to navigate to after submission |

The component builds the request body using the input and select configurations, then sends it to your backend.

## 🚀 Complete Example

Here is an example of using the component to create a new job application:

```jsx
import { useState } from "react";
import Form from "./Form";

export default function NewJob() {
  const [status, setStatus] = useState("Pending");

  return (
    <Form
      title="New Job"
      inputs={[
        {
          label: "Company",
          name: "company",
          type: "text",
        },
        {
          label: "Position",
          name: "position",
          type: "text",
        },
      ]}
      CheckBox={[
        {
          label: "status",
          options: ["Pending", "Accepted", "Declined"],
          state: status,
          setState: setStatus,
        },
      ]}
      action="http://localhost:5000/api/jobs"
      method="POST"
      authJWT={true}
      navTo="/jobs"
    />
  );
}
```

## 🔐 Authentication Example

For a login form, you can use the same component:

```jsx
<Form
  title="Login"
  inputs={[
    { label: "Email", name: "email", type: "email" },
    { label: "Password", name: "password", type: "password" },
  ]}
  action="http://localhost:5000/api/auth/login"
  method="POST"
  token={true}
  navTo="/dashboard"
/>
```

The `token` prop tells the component to save the returned authentication token, assuming the backend response matches the component's expected format.

## 💡 A Small Note

The component is configurable, but its props and expected backend response structure need to be followed.

The goal isn't to make every form work magically. It's to make common form logic reusable, so you can focus on what each form actually needs.

---

*Write less form JSX. Break fewer things. Probably.* 🐛

import { RuleTester } from "eslint";
import rule from "./no-setstate-in-useeffect.js";

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});

ruleTester.run("no-setstate-in-useeffect", rule, {
  valid: [
    // setState outside of useEffect
    {
      code: `
        const [count, setCount] = useState(0);
        const handleClick = () => setCount(1);
      `,
    },
    // useEffect without setState
    {
      code: `
        useEffect(() => {
          console.log("effect");
        }, []);
      `,
    },
    // Function that doesn't match the setter pattern
    {
      code: `
        useEffect(() => {
          fetchData();
        }, []);
      `,
    },
    // Function with lowercase after "set"
    {
      code: `
        useEffect(() => {
          settings();
        }, []);
      `,
    },
    // setTimeout (not a setter)
    {
      code: `
        useEffect(() => {
          setTimeout(() => {}, 1000);
        }, []);
      `,
    },
  ],

  invalid: [
    // Direct setState call in useEffect
    {
      code: `
        useEffect(() => {
          setCount(1);
        }, []);
      `,
      errors: [{ messageId: "setStateInEffect" }],
    },
    // setState in useLayoutEffect
    {
      code: `
        useLayoutEffect(() => {
          setValue("test");
        }, []);
      `,
      errors: [{ messageId: "setStateInEffect" }],
    },
    // setState inside condition
    {
      code: `
        useEffect(() => {
          if (condition) {
            setName("test");
          }
        }, [condition]);
      `,
      errors: [{ messageId: "setStateInEffect" }],
    },
    // Multiple setState calls
    {
      code: `
        useEffect(() => {
          setCount(1);
          setName("test");
        }, []);
      `,
      errors: [{ messageId: "setStateInEffect" }, { messageId: "setStateInEffect" }],
    },
    // React.useEffect
    {
      code: `
        React.useEffect(() => {
          setData(value);
        }, [value]);
      `,
      errors: [{ messageId: "setStateInEffect" }],
    },
    // setState in async function inside useEffect
    {
      code: `
        useEffect(() => {
          const fetch = async () => {
            const data = await api.get();
            setData(data);
          };
          fetch();
        }, []);
      `,
      errors: [{ messageId: "setStateInEffect" }],
    },
    // setState in cleanup function
    {
      code: `
        useEffect(() => {
          return () => {
            setCleanedUp(true);
          };
        }, []);
      `,
      errors: [{ messageId: "setStateInEffect" }],
    },
  ],
});

console.log("All tests passed!");

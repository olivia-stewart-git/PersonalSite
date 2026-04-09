# UPlugins - UCommand

UCommand is a plugin I was working on for creating command line input for Unity games, similar to Minecraft. It works via bindings to unit functions that are used in an expression language that is interpreted.

For example a binding:

```cs
[CommandNavigation("math")]
public class MathCommands
{
    public MathCommands()
    {
    }

    [GameCommand("add", "Adds two integers and returns the result.")]
    public static int Add(
        int a,
        int b)
    {
        return a + b;
    }
}
```

could be used like:
`math.add (math.add 50 50) 250`
which would output
`350`

# Home page layout

This diagram summarizes the layout implemented in [index.html](../index.html) and [style.css](../src/css/style.css).

```text
Below 600px                         At 600px and above
┌─────────────────────┐             ┌────────────────────────────────────────┐
│ Logo           Menu │             │ Logo   Home   About us   Contact       │
├─────────────────────┤             ├────────────────────────────────────────┤
│ Heading, intro, CTA │             │ Heading, intro, CTA                    │
│ on the hero image   │             │ on the left of the hero image          │
├─────────────────────┤             ├─────────────┬────────────┬─────────────┤
│ About us            │             │ About us    │ Our skills │ Get in touch│
│ Our skills          │             ├─────────────┴────────────┼─────────────┤
│ Get in touch        │             │ Agency details           │ Social icons│
├─────────────────────┤             └──────────────────────────┴─────────────┘
│ Social icons        │
│ Agency details      │
└─────────────────────┘
```

The navigation is visible without JavaScript. With JavaScript, the mobile menu can be opened and closed with the keyboard. The hero uses Montserrat text and the shared yellow accent.

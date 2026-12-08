# Complete Authentication UI Upgrade

A complete runnable HTML/CSS/JavaScript recreation of the 63.9-second uploaded video. It includes both Basic and Premium authentication UIs and all visible screens.

## Screens recreated from the video
- Sign in / Welcome Back
- Create Account / Get Started With Us (Premium)
- Verify Your Account / One More Step (6-digit OTP)
- Forgot Password
- Create New Password / Secure Your Account

The video shows Basic authentication first, then Premium authentication. Use the mode switch above the card to switch between them.

## Functionality
- Basic and Premium visual modes.
- Sign-in and sign-up forms with client-side validation.
- Password visibility controls.
- Remember-me checkbox and Terms & Conditions checkbox.
- Social sign-in buttons (demo feedback only).
- Six-digit OTP inputs with auto-advance, backspace navigation and paste support.
- OTP countdown and resend action.
- Forgot-password email validation and reset flow.
- Password strength meter and five password requirements.
- Confirm-password matching.
- Toast feedback and responsive layout.
- Illustrations are locally bundled SVG assets.

## Run
Open `index.html` directly, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Demo credentials / flow
No real account or backend is required:
1. Sign up with a name, valid email and a password meeting all five rules; accept Terms.
2. Enter any six digits in the OTP screen.
3. Or use Forgot Password, enter a valid email, then set a new password.
4. Sign-in validates required fields and displays a demo confirmation.

## Source fidelity and limitations
The video visibly contains Basic and Premium split-panel authentication screens, with sign-in, registration, OTP verification, forgot-password and reset-password states. Readable code-panel fragments include `.auth-card`, `.screen.active`, `.panel-left`, `.panel-right`, `.input-wrap`, `.btn-primary`, `data-go` screen navigation, and premium gradient/animation styles. These concepts are reflected in the project. The tiny source panels do not reveal every original source line, so the remaining code is reconstructed into a complete working front-end demo. Authentication, email delivery, OTP verification, OAuth, password storage and account persistence are not connected to a server. Do not use real passwords or sensitive credentials in this demo.

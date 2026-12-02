import styled, { createGlobalStyle } from 'styled-components'
import { Link } from 'react-router-dom'

export const GlobalStyle = createGlobalStyle`
  :root {
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #20302e;
    background: #f3f6f3;
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-weight: 400;
  }

  * {
    box-sizing: border-box;
  }

  body {
    min-width: 320px;
    min-height: 100vh;
    margin: 0;
    background:
      radial-gradient(ellipse at 12% -10%, rgba(196, 222, 203, 0.6), transparent 34rem),
      #f3f6f3;
  }

  button,
  input,
  textarea {
    font: inherit;
  }

  button,
  a {
    -webkit-tap-highlight-color: transparent;
  }

  button:focus-visible,
  a:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 3px solid rgba(43, 126, 96, 0.28);
    outline-offset: 3px;
  }
`

export const AppShell = styled.div`
  min-height: 100vh;
`

export const Navigation = styled.nav`
  display: flex;
  min-height: 76px;
  align-items: center;
  justify-content: center;
  padding: 14px 24px;
  border-bottom: 1px solid rgba(32, 63, 51, 0.08);
  background: rgba(251, 252, 250, 0.82);
  box-shadow: 0 4px 20px rgba(32, 63, 51, 0.025);
  backdrop-filter: blur(14px);
  gap: 8px;

  @media (max-width: 520px) {
    min-height: 66px;
    padding: 12px 10px;
    gap: 3px;
  }
`

export const NavLink = styled(Link)`
  display: inline-flex;
  min-height: 42px;
  align-items: center;
  padding: 0 16px;
  border-radius: 999px;
  color: #526661;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: color 160ms ease, background 160ms ease, transform 160ms ease;

  &:hover {
    transform: translateY(-1px);
    color: #24674f;
    background: #e7f0e8;
  }

  @media (max-width: 520px) {
    min-height: 38px;
    padding: 0 10px;
    font-size: 12px;
  }
`

export const NavButton = styled.button`
  min-height: 42px;
  margin: 0 5px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  color: #fff;
  background: #244b3e;
  box-shadow: 0 4px 10px rgba(36, 75, 62, 0.12);
  cursor: pointer;
  font-size: 14px;
  font-weight: 650;
  transition: background 160ms ease, transform 160ms ease;

  &:hover {
    transform: translateY(-1px);
    background: #193d32;
  }

  @media (max-width: 520px) {
    min-height: 38px;
    padding: 0 12px;
    font-size: 12px;
  }
`

export const MainContent = styled.main`
  width: min(900px, calc(100% - 40px));
  margin: 0 auto;
  padding: 36px 0 80px;

  @media (max-width: 520px) {
    width: calc(100% - 28px);
    padding: 25px 0 56px;
  }
`

export const StatusText = styled.p`
  display: table;
  margin: 0 auto 18px;
  padding: 7px 12px;
  border: 1px solid #dce8dd;
  border-radius: 999px;
  color: #4a705c;
  background: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  font-weight: 600;
`

export const PagePanel = styled.section`
  width: min(560px, 100%);
  margin: 18px auto 0;
  padding: 34px;
  border: 1px solid #e3eae4;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 18px 48px rgba(32, 63, 51, 0.07);

  @media (max-width: 520px) {
    padding: 25px 20px;
    border-radius: 18px;
  }
`

export const PageHeading = styled.h2`
  margin: 0 0 25px;
  color: #203d34;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(27px, 4vw, 35px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.15;
`

export const FormCard = styled.form`
  display: grid;
  gap: 20px;
`

export const FormGroup = styled.div`
  display: grid;
  gap: 9px;
`

export const FormLabel = styled.label`
  display: grid;
  color: #435b51;
  font-size: 13px;
  font-weight: 650;
  gap: 8px;
`

const fieldStyle = `
  width: 100%;
  border: 1px solid #dce5de;
  border-radius: 11px;
  color: #263d34;
  background: #fbfcfb;
  font-size: 14px;
  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;

  &:hover {
    border-color: #b8cdbd;
  }

  &:focus {
    border-color: #5b9b77;
    outline: none;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(61, 137, 91, 0.1);
  }
`

export const TextField = styled.input`
  ${fieldStyle}
  min-height: 48px;
  padding: 0 13px;
`

export const TextAreaField = styled.textarea`
  ${fieldStyle}
  min-height: 142px;
  padding: 12px 13px;
  line-height: 1.55;
  resize: vertical;
`

export const PrimaryButton = styled.button`
  min-height: 47px;
  justify-self: start;
  padding: 0 19px;
  border: 0;
  border-radius: 11px;
  color: #fff;
  background: #287c5d;
  box-shadow: 0 6px 13px rgba(40, 124, 93, 0.17);
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    background: #20694f;
    box-shadow: 0 8px 18px rgba(40, 124, 93, 0.23);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }
`

export const RequestsPanel = styled.section`
  h2 {
    margin: 0 0 22px;
    color: #203d34;
    font-family: Georgia, "Times New Roman", serif;
    font-size: clamp(30px, 4vw, 40px);
    font-weight: 500;
    letter-spacing: -0.05em;
  }
`

export const RequestList = styled.ol`
  display: grid;
  margin: 0 0 22px;
  padding: 0;
  gap: 11px;
  list-style: none;
`

export const RequestCard = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 21px;
  border: 1px solid #e2e9e3;
  border-radius: 15px;
  color: #30443d;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 5px 16px rgba(31, 59, 45, 0.035);
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #c8dbcc;
    box-shadow: 0 11px 24px rgba(31, 59, 45, 0.08);
  }

  @media (max-width: 520px) {
    padding: 16px;
    align-items: flex-start;
    gap: 12px;
  }
`

export const RequestDescription = styled.span`
  min-width: 0;
  line-height: 1.65;
  overflow-wrap: anywhere;
`

export const RequestAside = styled.div`
  display: flex;
  max-width: 42%;
  flex: 0 0 auto;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;

  @media (max-width: 520px) {
    max-width: 48%;
  }
`

export const RequestLocation = styled.span`
  color: #647d70;
  font-size: 13px;
  line-height: 1.5;
  text-align: right;
  overflow-wrap: anywhere;

  @media (max-width: 520px) {
    font-size: 12px;
  }
`

export const RemoveButton = styled.button`
  flex: 0 0 auto;
  padding: 7px 10px;
  border: 1px solid #e7e9e5;
  border-radius: 8px;
  color: #8b6a62;
  background: #fff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
  transition: border-color 150ms ease, color 150ms ease, background 150ms ease;

  &:hover {
    border-color: #eed2cd;
    color: #a44f43;
    background: #fff7f5;
  }
`

export const StaffActionButton = styled(PrimaryButton)`
  justify-self: auto;
  margin: 4px 0 0;
`

export const DecisionText = styled.p`
  margin: 19px 0 0;
  padding: 17px 19px;
  border: 1px solid #d1e4d4;
  border-radius: 13px;
  color: #315d46;
  background: #edf6ee;
  line-height: 1.65;
`

export const NotificationBanner = styled.div`
  width: min(900px, calc(100% - 40px));
  margin: 18px auto 0;
  padding: 13px 16px;
  border: 1px solid #cfe2d2;
  border-radius: 11px;
  color: #326b4d;
  background: #edf7ef;
  box-shadow: 0 6px 18px rgba(34, 79, 53, 0.06);
  font-size: 14px;

  @media (max-width: 520px) {
    width: calc(100% - 28px);
  }
`

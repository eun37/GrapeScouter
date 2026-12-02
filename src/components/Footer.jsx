export default function Footer({ hidden }) {
  return (
    <footer className="footer" hidden={hidden}>
      <p>
        &copy; 쓰담콩@엘리시움 <br />
        DATA BASED ON{' '}
        <a href="https://openapi.nexon.com/" target="_blank" rel="noopener noreferrer">
          <span className="nexon">NEXON</span> OPEN API
        </a>
      </p>
    </footer>
  );
}

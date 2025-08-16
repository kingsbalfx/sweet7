export default function Home(props) {
  return (
    <main style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh',flexDirection:'column',fontFamily:'Inter, Arial, sans-serif'}}>
      <h1>Welcome</h1>
      <p>{props.message || 'You are signed in.'}</p>
    </main>
  )
}

export async function getServerSideProps({ req }) {
  const cookieHeader = req.headers?.cookie || '';
  const cookies = cookieHeader.toLowerCase();

  const authCookieIndicators = [
    'session_token', 'session', 'token', 'admin', 'jwt', 'supabase-auth-token',
    'nextauth.session-token', 'auth', 'sbaz_session', 'access_token', 'sessionid'
  ];

  const isAuthed = authCookieIndicators.some(ind => cookies.includes(ind.toLowerCase() + '='));

  if (!isAuthed) {
    return {
      redirect: {
        destination: '/login',
        permanent: false
      }
    };
  }

  return {
    props: {
      message: 'Welcome back — you are authenticated.'
    }
  };
}

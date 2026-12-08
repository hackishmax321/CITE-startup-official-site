import RouteLoadingScreen from "@/components/loading_screen/RouteLoadingScreen";


export default function Template({ children }) {
  return (
    <>
      {children}
      <RouteLoadingScreen />
    </>
  );
}
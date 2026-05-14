import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs>
      {/* A tela inicial é a primeira filha do Tabs, que será o index.tsx */}
      <Tabs.Screen name="index" options={{ title: 'Destinos' }} />

      <Tabs.Screen name="items" options={{title: "Itens Destinos"}}/>
      
    </Tabs>

    
  );
}
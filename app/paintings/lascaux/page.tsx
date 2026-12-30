import PaintingDetail from "@/components/PaintingDetail";

export default function Lascaux() {
  return (
    <PaintingDetail
      title="Lascaux IV"
      year="2026"
      medium="Oil on canvas"
      dimensions='30" × 60"'
      image="/images/lascaux.jpeg"
   descriptionIntellectuals={
        <p>The famous Lascaux cave structure, which features some of the first art created by human beings, has been reconstructed twice using modern technology. First in the form of “Lascaux II”, the cast replica and museum of the caves and subsequently in “Lascaux III”, a traveling exhibition of the museum. The act of reconstructing the cave and replicating these early paintings leads today’s artist to an obvious conclusion: contemporary man is insulated and neutered by the comforts the technological fruit his ancestors seeded and will bend the power of this inherited technological ability towards a recovery of the same emotional connection technology has made obsolete. Cha-Ching!
<br />
Videos, video games, photos, digital images, the two dimensional surfaces we see them on and the technology which makes them happen are in a way the best facilitators of time travel that we can attain today. Early humans sparked a march towards technological progress using their hands, reaching towards the future to enrich, heighten and escape the present. Contemporary man, constantly surrounded by the past in two dimensional screen form, also reaches to attain that simpler past. This arrangement of paint depicts the bridge of that escapism. 
</p>
      }
      />
  
  );
}

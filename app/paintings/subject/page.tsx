import PaintingDetail from "@/components/PaintingDetail";

export default function Subject() {
  return (
    <PaintingDetail
      title="Subject; Predicate."
      year="2026"
      medium="Oil on canvas"
      dimensions='24" × 30"'
      image="/images/subject.jpg"
   descriptionIntellectuals={
        <p>The fourth dimension. Picasso and Matisse, the patron saints of these paintings, were both familiar with the concept of a spatial fourth dimension. Picasso famously lived in the Bateau Lavoir building with Maurice Princet, an expert in spatial dimensions, and discussed with him the fourth dimension and non-Euclidean geometry. Today it remains true that a spatial fourth dimension, which would involve creating directions perpendicular to the three known spatial dimensions of length, width and height, has never been physically proven. Picasso knew about these concepts, but Dali is the most notable artist that has tried to paint a 4 dimensional object, a hypercube (tesseract) cross. In my opinion no attempt at rendering the fourth dimension in a painting has been effective and the concept of a spatial fourth dimension remains seemingly impossible for our three dimensional lives to grapple or coexist with. There is, however, no controversy in scientists today maintaining that the passage of time is itself another dimension, the quote unquote “fourth” dimension. 
<br/>
<br/>
This painting showcases the depiction of time as a dimension. The progression of time can be pictured on a two dimensional surface in slices or planes which capture sequential positions of a subject at specific times which frame the subject’s motion. When you see time and motion in slices, the concept of cause and effect is immediately implicated. Choices as simple as moving left instead of right could mean the difference between life and death as time unfolds the results of seemingly insignificant actions. Big things have small beginnings. We typically think about this in terms of our own fates, the fates of the subjects of literature or kings, philosophers, political heroes, but of course these rules apply across every living thing.
</p>
      }
/>

  );
}

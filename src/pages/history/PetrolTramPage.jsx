import TramPageLayout from "./TramPageLayout";
import {
  MainImg,
  Text,
  EventList,
  ImageRow,
  Figure,
  FigImg,
  VideoWrapper
} from "./TramPage.styled";

import photo1 from "../../assets/petrol-tram-2.webp";
import photo2 from "../../assets/petrol-tram.jpg";
import photo3 from "../../assets/petrol-tram-1.webp";

const PetrolTramPage = () => {
  return (
    <TramPageLayout title="Киевский бензотрамвай" crumb="Бензотрамвай">
      <MainImg src={photo1} alt="Бензотрамвай" />

      <Text>
        Киевский бензотрамвай (Дарницкий (Слободской) мототрамвай, разг.
        «Примус») — трамвай с тягой на бензиновых двигателях, соединивший Киев
        и посёлки на левом берегу Днепра, которые на тот момент административно
        относились к Черниговской губернии.
      </Text>

      <Text>
        Движение на трамвайной линии было открыто 25 апреля (8 мая) 1912 года
        на участке Предмостная слободка — Никольская слободка (поблизости
        нынешней станции метро «Левобережная») — Дарница (севернее
        одноимённой железнодорожной станции).
      </Text>

      <ImageRow>
        <Figure>
          <FigImg src={photo2} alt="Киевский бензотрамвай" loading="lazy" />
        </Figure>
        <Figure>
          <FigImg src={photo3} alt="Киевский бензотрамвай" loading="lazy" />
        </Figure>
      </ImageRow>

      <Text>
        В 1913 году трамвайная линия была продлена до Броваров. В 1920–1925
        годах линия не работала из-за разрушения мостов через Днепр. В 1934
        году линию электрифицировали. Движение на трамвайной линии было
        прекращено в сентябре 1941 года, после войны не восстанавливалось.
      </Text>

      <Text>
        При перенумерации городских трамвайных маршрутов в конце 1926 года
        маршруты бывшего Дарницкого трамвая получили номера:
      </Text>

      <EventList>
        <li>№ 14 «Почтовая площадь — Никольская слободка» (6,025 км)</li>
        <li>№ 15 «Никольская слободка — Дарница» (4,202 км)</li>
        <li>№ 16 «Никольская слободка — Бровары» (13,656 км)</li>
      </EventList>
        <VideoWrapper>
        <iframe
          src="https://www.youtube-nocookie.com/embed/L86MuC4gu28"
          title="Киевский бензотрамвай — видео"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </VideoWrapper>
    </TramPageLayout>
    
  );
};

export default PetrolTramPage;
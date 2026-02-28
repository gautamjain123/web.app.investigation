import {
  Component,
  OnInit,
  AfterViewInit,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SuspectService } from '../../common/services/suspect.service';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-suspect-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './suspect-details.component.html',
  styleUrls: ['./suspect-details.component.scss']
})
export class SuspectDetailsComponent implements OnInit, AfterViewInit {

  suspectId!: number;
  suspect: any;
  map!: any;

  constructor(
    private route: ActivatedRoute,
    private suspectService: SuspectService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  // ✅ Get suspect data safely
  ngOnInit(): void {
    this.suspectId = Number(this.route.snapshot.paramMap.get('id'));
    this.suspect = this.suspectService.getTravelData(this.suspectId);
  }

  // ✅ Load Leaflet only in browser (SSR Safe)
  async ngAfterViewInit(): Promise<void> {

    if (!isPlatformBrowser(this.platformId)) return;

    const L = await import('leaflet');

    this.map = L.map('map', {
      zoomControl: true
    }).setView([22.9734, 78.6569], 5); // India Center

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 18,
        attribution: '© OpenStreetMap'
      }
    ).addTo(this.map);

    this.loadRoutes(L);

    // Prevent broken tiles
    setTimeout(() => {
      this.map.invalidateSize();
    }, 200);
  }

  // ✅ Professional Investigation Marker Logic
  loadRoutes(L: any) {

    if (!this.suspect?.days) return;

    const travel = this.suspect.days;
    const routeColors = ['#dc2626', '#2563eb', '#16a34a']; // red, blue, green

    let allPoints: any[] = [];

    // 🔥 Custom marker icons
    const greenIcon = L.icon({
      iconUrl: '../../../../assets/icons/green-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const yellowIcon = L.icon({
      iconUrl: '../../../../assets/icons/yellow-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const blackIcon = L.icon({
      iconUrl: '../../../../assets/icons/black-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const redIcon = L.icon({
      iconUrl: '../../../../assets/icons/red-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    const blueIcon = L.icon({
      iconUrl: 'assets/icons/blue-marker.png',
      shadowUrl: 'assets/icons/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41]
    });

    Object.keys(travel).forEach((day, index) => {

      const points = travel[day].map((p: any) => [p.lat, p.lng]);

      // Draw route line
      L.polyline(points, {
        color: routeColors[index],
        weight: 4
      }).addTo(this.map);

      travel[day].forEach((location: any) => {

        let selectedIcon = blueIcon;
        const place = location.place.toLowerCase();

        if (place.includes('home')) {
          selectedIcon = greenIcon;
        }
        else if (place.includes('atm')) {
          selectedIcon = yellowIcon;
        }
        else if (place.includes('warehouse') || place.includes('industrial') || place.includes('storage')) {
          selectedIcon = blackIcon;
        }
        else if (place.includes('suspicious') || place.includes('finance') || place.includes('meeting')) {
          selectedIcon = redIcon;
        }

        L.marker([location.lat, location.lng], { icon: selectedIcon })
          .addTo(this.map)
          .bindPopup(`
            <div style="font-size:13px">
              <b>Suspect:</b> ${this.suspect.name}<br/>
              <b>Day:</b> ${day}<br/>
              <b>Location:</b> ${location.place}<br/>
              <b>Time:</b> ${location.time}
            </div>
          `);
      });

      allPoints = [...allPoints, ...points];
    });

    // Auto zoom to full route
    if (allPoints.length) {
      const bounds = L.latLngBounds(allPoints);
      this.map.fitBounds(bounds, { padding: [40, 40] });
    }
  }
}
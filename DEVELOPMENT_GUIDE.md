# Angular Development Guide

Complete guide for developing and extending the Leisure X Holidays Angular application.

## 🏗️ Project Architecture

```
tourism-agency/
├── src/
│   ├── app/
│   │   ├── components/          # UI Components
│   │   │   ├── navbar/          # Navigation bar
│   │   │   ├── hero/            # Landing hero section
│   │   │   ├── features/        # Features showcase
│   │   │   ├── packages/        # Tour packages
│   │   │   ├── gallery/         # Image gallery
│   │   │   ├── about/           # About company
│   │   │   ├── contact/         # Contact form
│   │   │   ├── newsletter/      # Newsletter signup
│   │   │   └── footer/          # Site footer
│   │   │
│   │   ├── services/            # Business Logic
│   │   │   ├── tour.service.ts
│   │   │   └── contact.service.ts
│   │   │
│   │   ├── app-routing.module.ts  # Routes
│   │   ├── app.module.ts          # Root module
│   │   └── app.component.*        # Root component
│   │
│   ├── environments/            # Configuration
│   │   ├── environment.ts       # Dev config
│   │   └── environment.prod.ts  # Prod config
│   │
│   ├── assets/                  # Static files
│   ├── styles.css               # Global styles
│   ├── main.ts                  # Entry point
│   ├── index.html               # HTML template
│   └── polyfills.ts             # Polyfills
│
├── angular.json                 # CLI config
├── tsconfig.json                # TypeScript config
├── package.json                 # Dependencies
└── README.md                    # Documentation
```

## 📦 Core Concepts

### 1. Components

Components are the building blocks of Angular applications.

#### Component Anatomy
```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.css']
})
export class ExampleComponent implements OnInit {
  // Component logic
  constructor() { }

  ngOnInit(): void {
    // Initialization logic
  }
}
```

#### Component Lifecycle Hooks
- `ngOnInit()` - Called after component is initialized
- `ngOnDestroy()` - Called before component is destroyed
- `ngAfterViewInit()` - Called after view is initialized
- `ngOnChanges()` - Called when input properties change

### 2. Services

Services provide reusable business logic and data management.

#### Creating a Service
```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExampleService {
  private dataSubject = new BehaviorSubject<any>([]);
  public data$ = this.dataSubject.asObservable();

  constructor() { }

  getData(): Observable<any> {
    return this.data$;
  }

  updateData(newData: any): void {
    this.dataSubject.next(newData);
  }
}
```

### 3. Dependency Injection

Angular's built-in DI system:
```typescript
export class MyComponent {
  constructor(private myService: MyService) {
    // Service is automatically injected
  }
}
```

### 4. RxJS Observables

For reactive data flow:
```typescript
// Creating an Observable
const data$ = new Observable(observer => {
  observer.next('data');
  observer.complete();
});

// Subscribing
data$.subscribe(value => console.log(value));

// Using BehaviorSubject
const subject = new BehaviorSubject<string>('initial');
subject.next('new value');
subject.subscribe(value => console.log(value));
```

### 5. Forms

Two approaches:

#### Template-Driven Forms
```html
<form #myForm="ngForm" (ngSubmit)="onSubmit(myForm)">
  <input [(ngModel)]="data" name="data" required>
  <button type="submit">Submit</button>
</form>
```

#### Reactive Forms (Recommended)
```typescript
export class MyComponent {
  myForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.myForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.myForm.valid) {
      console.log(this.myForm.value);
    }
  }
}
```

## 🎨 Working with Templates

### Data Binding

#### Interpolation
```html
<p>{{ variableName }}</p>
```

#### Property Binding
```html
<img [src]="imagePath" [alt]="imageAlt">
```

#### Event Binding
```html
<button (click)="handleClick()">Click Me</button>
```

#### Two-Way Binding
```html
<input [(ngModel)]="username">
```

### Directives

#### Structural Directives
```html
<!-- ngIf -->
<div *ngIf="isVisible">Visible</div>

<!-- ngFor -->
<li *ngFor="let item of items">{{ item.name }}</li>

<!-- ngSwitch -->
<div [ngSwitch]="status">
  <div *ngSwitchCase="'active'">Active</div>
  <div *ngSwitchDefault>Inactive</div>
</div>
```

#### Attribute Directives
```html
<!-- ngClass -->
<div [ngClass]="{ 'active': isActive, 'disabled': isDisabled }">
  Content
</div>

<!-- ngStyle -->
<div [ngStyle]="{ 'color': textColor, 'font-size': fontSize }">
  Content
</div>
```

## 🚀 Adding New Features

### Step 1: Create a New Component

```bash
ng generate component components/my-component
# or
ng g c components/my-component
```

This creates:
- `my-component.component.ts`
- `my-component.component.html`
- `my-component.component.css`
- `my-component.component.spec.ts`

### Step 2: Define Component Logic

```typescript
import { Component, OnInit } from '@angular/core';
import { MyService } from '../../services/my.service';

@Component({
  selector: 'app-my-component',
  templateUrl: './my-component.component.html',
  styleUrls: ['./my-component.component.css']
})
export class MyComponentComponent implements OnInit {
  data: any[] = [];

  constructor(private myService: MyService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.myService.getData().subscribe(
      data => this.data = data
    );
  }
}
```

### Step 3: Create Template

```html
<div class="my-component">
  <h2>My Component</h2>
  <ul>
    <li *ngFor="let item of data">{{ item.name }}</li>
  </ul>
</div>
```

### Step 4: Add Styling

```css
.my-component {
  padding: 20px;
  background: #f5f5f5;
}

.my-component h2 {
  color: #667eea;
}
```

### Step 5: Register in Module

The component is automatically registered if generated with CLI. Otherwise add to `app.module.ts`:

```typescript
import { MyComponentComponent } from './components/my-component/my-component.component';

@NgModule({
  declarations: [
    MyComponentComponent
  ],
  // ...
})
export class AppModule { }
```

### Step 6: Add Route (if needed)

In `app-routing.module.ts`:

```typescript
const routes: Routes = [
  { path: 'my-component', component: MyComponentComponent },
  // ...
];
```

### Step 7: Use in Template

```html
<app-my-component></app-my-component>

<!-- Or navigate via router -->
<a routerLink="/my-component">My Component</a>
```

## 🔧 Creating Services

### Example: Data Service

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

interface DataItem {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private dataSubject = new BehaviorSubject<DataItem[]>([]);
  public data$ = this.dataSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadData();
  }

  private loadData(): void {
    this.http.get<DataItem[]>('/api/data').subscribe(
      data => this.dataSubject.next(data),
      error => console.error('Error loading data:', error)
    );
  }

  getData(): Observable<DataItem[]> {
    return this.data$;
  }

  addData(item: DataItem): Observable<DataItem> {
    return this.http.post<DataItem>('/api/data', item).pipe(
      map(newItem => {
        const current = this.dataSubject.value;
        this.dataSubject.next([...current, newItem]);
        return newItem;
      })
    );
  }

  deleteData(id: number): Observable<void> {
    return this.http.delete<void>(`/api/data/${id}`).pipe(
      map(() => {
        const current = this.dataSubject.value;
        this.dataSubject.next(current.filter(item => item.id !== id));
      })
    );
  }
}
```

## 🎯 Best Practices

### 1. Use OnPush Change Detection
```typescript
@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExampleComponent { }
```

### 2. Unsubscribe Properly
```typescript
export class MyComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.myService.data$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(data => {
      // Handle data
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

### 3. Use Async Pipe
```html
<!-- Instead of subscribe in component -->
<div>{{ data$ | async }}</div>

<!-- With ngFor -->
<li *ngFor="let item of items$ | async">{{ item.name }}</li>
```

### 4. Type Everything
```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

export class UserService {
  getUser(id: number): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }
}
```

### 5. Organize Imports
```typescript
// Angular imports
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

// RxJS imports
import { Observable } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

// App imports
import { MyService } from '../../services/my.service';
```

## 🧪 Testing

### Unit Tests
```typescript
describe('MyComponent', () => {
  let component: MyComponent;
  let fixture: ComponentFixture<MyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyComponent ],
      providers: [ MyService ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load data', () => {
    expect(component.data.length).toBeGreaterThan(0);
  });
});
```

### Running Tests
```bash
npm test                    # Run all tests
ng test --code-coverage   # With coverage report
ng test --watch=false     # Run once
```

## 🔍 Debugging

### Using Angular DevTools
1. Install Angular DevTools browser extension
2. Open Chrome DevTools (F12)
3. Go to Angular tab
4. Inspect components and services

### Console Logging
```typescript
export class MyComponent {
  ngOnInit(): void {
    console.log('Component initialized:', this.data);
  }
}
```

### Breakpoints
1. Open DevTools Sources tab
2. Click line number to set breakpoint
3. Step through code execution

## 📚 Common Patterns

### Parent-Child Communication
```typescript
// Parent
<app-child [data]="parentData" (eventEmitted)="onChildEvent($event)"></app-child>

// Child
@Component({
  selector: 'app-child',
  template: '<button (click)="sendEvent()">Send</button>'
})
export class ChildComponent {
  @Input() data: any;
  @Output() eventEmitted = new EventEmitter<any>();

  sendEvent(): void {
    this.eventEmitted.emit({ message: 'From child' });
  }
}
```

### Shared Service Pattern
```typescript
// Service
@Injectable({ providedIn: 'root' })
export class SharedService {
  private messageSubject = new Subject<string>();
  message$ = this.messageSubject.asObservable();

  sendMessage(message: string): void {
    this.messageSubject.next(message);
  }
}

// Component A
export class ComponentA {
  constructor(private sharedService: SharedService) {}
  
  send(): void {
    this.sharedService.sendMessage('Hello Component B');
  }
}

// Component B
export class ComponentB {
  message$ = this.sharedService.message$;
  
  constructor(private sharedService: SharedService) {}
}
```

## 📝 Common Tasks

### Update Package
Add new package data to TourService:
```typescript
const newPackage: Package = {
  id: 7,
  name: 'New Destination',
  duration: '7 Days',
  price: '$1,999',
  description: 'Amazing destination...',
  imageId: 'google_drive_image_id'
};

// In service
this.packages.push(newPackage);
this.packagesSubject.next([...this.packages]);
```

### Add New Route
```typescript
// In app-routing.module.ts
{ path: 'new-page', component: NewPageComponent }
```

### Update Contact Info
Edit `contact.service.ts`:
```typescript
const contactInfo: ContactInfo = {
  phones: ['+91 NEW_PHONE'],
  emails: ['newemail@example.com'],
  address: 'New Address',
  whatsappNumber: 'NEW_WHATSAPP_NUMBER'
};
```

## 🚀 Performance Tips

1. **Lazy Loading Routes**
   ```typescript
   { path: 'admin', loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) }
   ```

2. **Optimize Images**
   ```html
   <img [src]="imageUrl" loading="lazy" alt="description">
   ```

3. **Use TrackBy in ngFor**
   ```html
   <div *ngFor="let item of items; trackBy: trackByFn">{{ item }}</div>
   ```
   ```typescript
   trackByFn(index: number, item: any): number {
     return item.id;
   }
   ```

## 🔗 Resources

- [Angular Documentation](https://angular.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular Style Guide](https://angular.io/guide/styleguide)

## 📞 Troubleshooting

### Port Already in Use
```bash
ng serve --port 4201
```

### Module Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Styles Not Applied
- Check component `styleUrls` path
- Verify CSS file exists
- Clear browser cache (Ctrl+Shift+Delete)

### Data Not Updating
- Use `BehaviorSubject` instead of `Subject`
- Ensure you're calling `.next()` to emit new values
- Check for unsubscribed observables

---

Happy coding! 🚀

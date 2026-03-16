# ReactNative-Template Clean MVVM Documentation

This template is used to build mobile applications with React Native. It contains a tiny project using a dummy api with a sample store, navigation and some UI components so you can get your bearings when starting a new application.

## **Table of Contents**

- [Introduction](#introduction)
- [Template Structure](#template-structure)
- [Architecture Layers](#architecture-layers)
- [Dependencies](#dependencies)
- [How to use](#how-to-use)
- [Scripts](#scripts)
- [Communication](#communication)
  
<a name="introduction"></a>
## **About architecture**

Exploring the advantages of the Clean MVVM architecture in React Native can provide valuable insights into building robust and maintainable applications. This architecture is designed to enhance modularity, testability, and scalability, making it an excellent choice for developers. Let's delve into the key aspects that make Clean MVVM a solid foundation for Cargill React Native projects.

<a name="template-structure"></a>
## **Template structure**

```bash
src
    ├── view 
    ├── viewController  
    ├── viewModel
        ├── redux 
    ├── model  
    ├── navigation        
    └──
```

<a name="architecture-layers"></a>
## Architecture Layers:

### View:
- This is the UI layer through which the users interact.

### viewController:
- This has access to the ViewModel and handles user input.

### viewModel:
- This has access to the Model and handles business logic.

In the context of Redux, actions can be considered as ViewModels because they carry the main logic responsible for fetching and handling data. Actions act as controllers that manage the flow of data in the application.

Despite their ViewModel-like characteristics, Redux actions are not equivalent to the Model. They don’t directly change the application state or data. Actions trigger the changes by dispatching to reducers, which then update the state.

### model:
- This is the place where data resides.



<a name="dependencies"></a>
## Dependencies 

The main dependencies used in the project. 

 | Name | Function | Documentation |
 | --- | ---| --- |
 | Redux Toolkit | Global state management| [homepage](https://redux-toolkit.js.org/introduction/quick-start)|
 | redux-thunk | Asynchronous action handling |[github](https://github.com/reduxjs/redux-thunk) | 
 | React Natigation | Routing and navigation for your React Native apps | [homepage](https://reactnavigation.org/)|
 | Jest | Test runner framework | [homepage](https://jestjs.io/)|
 | Testing Library | Testing utilities | [homepage](https://github.com/callstack/react-native-testing-library/)|

<a name="how-to-use"></a>
## **How to use**
You will need NodeJS, Watchman, the React Native command line, Android Studio and Xcode.

- Fork the project or create a new one with this one as a template.
- If you want, open `package.json` and replace `reactNativeTemplate` with the name of your app
- Navigate to the project folder.
- Run command `npm install` to install all dependencies.
- Run `npx react-native upgrade` to upgrading to the lastest version
- Navigate to ios folder and run command `pod install`
- Run command `react-native run ios` or `react-native run-android`

<a name="scripts"></a>
## Scripts

In the project directory, you can run the following commands:

| Command | Function |
| --- | --- |
| `npm start` | Runs your app in development mode.|
| `npm test` | Runs the [jest](https://jestjs.io/) test runner on your tests. |
| `npm run ios` | Like `npm start`, but also attempts to open your app in the iOS Simulator if you're on a Mac and have it installed. | 
|`npm run android`| Like `npm start`, but also attempts to open your app on a connected Android devive or emulator. |
| `npm run lint`| Runs the static code analysis tool used to flag programming errors |

## Architecture Overview

### 1. Modularity and Separation of Concerns:
- The Clean MVVM architecture promotes modularity by separating the application into distinct layers: Presentation, Domain, and Data.
- This separation allows for independent development and testing of each module, making the codebase more maintainable.

### 2. Maintainability and Testability:
- The Model-View-ViewModel (MVVM) pattern in React Native ensures a clear separation between the user interface and business logic.
- This separation enhances code maintainability and enables easier unit testing of business logic by isolating it in the ViewModel layer.

### 3. Reusability of Components:
- Components in the Presentation layer (React components) are kept simple and focused on rendering UI elements.
- Business logic resides in the ViewModel layer, promoting reusability of the logic across different components.

### 4. Single Responsibility Principle (SRP):
- Each module in the architecture has a specific responsibility, aligning with the SRP.
- Presentation handles UI rendering, ViewModel manages business logic, and the Domain layer contains the core business rules.

### 5. Scalability:
- As the application grows, the Clean MVVM architecture accommodates scalability by allowing developers to add new features or modify existing ones without significant impact on other parts of the system.

### 6. Ease of Onboarding for Developers:
- For junior developers, the architecture provides a clear structure, making it easier to understand and contribute to the codebase.
- Documentation and guidelines for each layer help in maintaining consistency across the project.

<a name="communication"></a>
## Communication Flow in Clean MVVM Structure

Adopting the MVVM (Model-View-ViewModel) architecture enhances code maintainability and scalability. MVVM’s clear separation of concerns allows for easy addition or removal of features, promoting a more scalable application. It also facilitates independent unit testing for each component, ensuring reliable and efficient testing processes.

![Clean MVVM architecture patern](https://miro.medium.com/v2/resize:fit:1400/format:webp/1*uvEzrMClTIkE2eSHFOXBUw.png)


Further, let's try to see how these components are associated with each other and what they are accountable for

- View:
This is nothing but the User Interface that the user interacts with when they open the application. It is just a Presentational Component that does the job of displaying the data and triggering some actions based on user interactions. Due to this, Views can be reused and tested easily as there is no logic in them.

Basically, when the user does any action/event the View will trigger the corresponding action in the ViewController.

- ViewController:
It does the job of helping view to respond to any user interaction or events. The View is not aware of ViewModel it only relies on ViewController to supply all the required data.

A ViewController can hold reference of multiple ViewModel (one-to-many relationship) and can pass the massaged/prepared data to the View as and when required.

- ViewModel:
ViewModel helps in providing access to the data in Model to the consumers (ViewControllers). It is just a kind of utility that can be used anywhere and is not at all worried about who consumes the data. This makes it easy to test and interact with multiple different consumers.

It interacts directly with the Model and any updates on the Model will directly be reflected in the View. Also, a ViewModel can be consumed by multiple different controllers.

Also, there are properties in the ViewModel which we want to display in the View and the View gets access to those properties via ViewController.(So, this component observes these changes and manages the update with the View)

- Model:
This is the data store of the application where the whole app data from multiple sources resides (Network calls, Cache, etc). It only contains the logic that updates the data in it and cannot be manipulated by View or ViewController directly.

Here, we tried decoupling the logic from the view and separated out ViewModel and ViewController. This allows the code to be more testable and readable.

## Container
To build and use the container should run this commands.
 `podman build -t reactnative-app .` and this one when the build is succes
 `podman run -it --rm -p 8081:8081 -v $(pwd):/app reactnative-app`


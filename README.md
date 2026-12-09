# Redux Checkpoint – ToDo App

Application ToDo réalisée avec **React** et **Redux Toolkit** pour gérer l'état global.

Auteur : Hakim Athamnia ([hakimathamnia](https://github.com/hakimathamnia))

## Fonctionnalités

- Ajouter une nouvelle tâche
- Marquer une tâche comme faite / non faite
- Filtrer les tâches : toutes, faites, non faites
- Modifier la description d'une tâche
- Supprimer une tâche

Chaque tâche possède les attributs : `id`, `description`, `isDone`.

## Structure du projet

```
src/
├── components/
│   ├── AddTask.jsx    # formulaire d'ajout d'une tâche
│   ├── ListTask.jsx   # liste des tâches + filtre (done / not done)
│   └── Task.jsx       # une tâche : cocher, modifier, supprimer
├── redux/
│   ├── store.js       # configuration du store
│   └── taskSlice.js   # state, reducers et actions des tâches
├── App.jsx
├── main.jsx           # Provider Redux
└── index.css
```

## State Redux

```js
{
  tasks: [{ id, description, isDone }],
  filter: "all" | "done" | "notDone"
}
```

Actions : `addTask`, `toggleTask`, `editTask`, `deleteTask`, `setFilter`.

## Lancer le projet

```bash
npm install
npm run dev
```

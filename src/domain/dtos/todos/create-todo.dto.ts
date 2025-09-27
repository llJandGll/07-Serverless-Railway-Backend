export class CreateTodoDto {
  private constructor(
    public readonly title: string,
    public readonly text: string,
    public readonly completedAt: Date | null
  ) {}

  static create( props: {[key: string]: any} ): [string, undefined] | [undefined, CreateTodoDto] {
    const { title, text, completedAt } = props;

    if (!title) return ['title is required', undefined];
    if (!text) return ['text is required', undefined];

    let completedAtDate : Date | null = null;
    
    if (completedAt) {
      completedAtDate = new Date(completedAt);
      if (isNaN(completedAtDate.getTime())) {
        return ['completedAt must be a valid date', undefined];
      }
    }

    if ( !completedAt ) {
      completedAtDate = null;
    }
    
    // Pasamos la variable ya procesada (que es un Date o undefined)
    return [ undefined, new CreateTodoDto(title, text, completedAtDate) ];
  }
}
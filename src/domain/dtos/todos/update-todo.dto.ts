


export class UpdateTodoDto {
  private constructor(
    public readonly id: number,
    public readonly title?: string,
    public readonly text?: string,
    public readonly completedAt?: Date | null
  ) {}

  get values() {
    const returnObj: {[key: string]: any} = {};
    if (this.title) returnObj.title = this.title;
    if (this.text) returnObj.text = this.text;
    if (this.completedAt) returnObj.completedAt = this.completedAt;
    return returnObj;
  }
  
  static create( props: {[key: string]: any} ): [string, undefined] | [undefined, UpdateTodoDto] {
    const { id, title, text, completedAt } = props;

    if (!id) return ['id is required', undefined];
    if (isNaN(id)) return ['id must be a number', undefined];

    let newCompletedAt  = completedAt;

    if (completedAt) {
      newCompletedAt = new Date(completedAt);
      if( newCompletedAt.toString() === 'Invalid Date' || isNaN(newCompletedAt.getTime()) ) return ['completedAt is not a valid date', undefined];
    }

    return [ undefined, new UpdateTodoDto(id, title, text, newCompletedAt) ];
  }
}
